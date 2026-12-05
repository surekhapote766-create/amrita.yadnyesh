const $ = selector => document.querySelector(selector);
const titles = subjectNames;
const outline = "https://webfiles.amrita.edu/2025/12/bca-ahead-curriculum-and-syllabus.pdf";
const sourcePages = [19,17,12,15,10];
const courseReferences = [
  [["Python language reference","https://docs.python.org/3/reference/expressions.html"]],
  [["NIST authentication guidance","https://pages.nist.gov/800-63-4/sp800-63b/authenticators/"]],
  [["NIST normal distribution reference","https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm"]],
  [],
  [["LinkedIn profile guide","https://www.linkedin.com/help/linkedin/answer/a554351"]]
];
const storageKey = "bca-study-desk-v2";
const hour = 3600000;
const foods = [
  {name:"Apple", cost:5, boost:15},
  {name:"Rice bowl", cost:12, boost:40},
  {name:"Festival platter", cost:22, boost:80}
];
const makeSave = () => ({points:0, solved:{}, daily:{}, cursors:{}, review:{}, lastSubject:0, pet:{fullness:75, at:Date.now()}});
const validNumber = n => Number.isSafeInteger(n) && n >= 0;
function validate(data) {
  const record = object => object && typeof object === "object" && !Array.isArray(object);
  return record(data) && validNumber(data.points) &&
    ["solved","daily","cursors"].every(key => record(data[key])) &&
    Object.values(data.solved).every(value => value === true) &&
    Object.values(data.daily).every(value => value === true) &&
    Object.values(data.cursors).every(validNumber) &&
    (data.review === undefined || (record(data.review) && Object.values(data.review).every(value => value === true))) &&
    (data.lastSubject === undefined || (validNumber(data.lastSubject) && data.lastSubject < titles.length)) &&
    record(data.pet) && validNumber(data.pet.fullness) && data.pet.fullness <= 100 &&
    validNumber(data.pet.at) && data.pet.at <= Date.now();
}
let save = makeSave();
try {
  const previous = JSON.parse(localStorage.getItem(storageKey));
  if (validate(previous)) save = previous;
} catch {
  $("#save-status").textContent = "Browser storage is unavailable. Export your progress before closing.";
}
function persist(message) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(save));
    $("#save-status").textContent = message || "Progress is saved on this browser.";
  } catch {
    $("#save-status").textContent = "Progress is in memory. Export it before closing.";
  }
}
const selector = $("#subject");
const content = $("#content");
const buttons = [...document.querySelectorAll("[data-mode]")];
const day = () => new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
let shownDay = day();
let mode = "notes";
let recall = 0;
let reviewOnly = false;
let displayedFullness;

function add(parent, tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  parent.append(node);
  return node;
}
function button(parent, text, action, className) {
  const node = add(parent, "button", text, className);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}
function link(parent, label, url) {
  const anchor = add(parent,"a",label);
  anchor.href = url;
  return anchor;
}
const pages = () => window.library[selector.value] || [];
const courseIndex = () => selector.selectedIndex;
const key = index => courseIndex() + "/" + index;
const current = () => Math.min(save.cursors[courseIndex()] || 0, Math.max(0,pages().length - 1));

function updateProgress() {
  const total = pages().length;
  const complete = pages().filter((_,index) => save.solved[key(index)]).length;
  $("#progress").textContent = complete + " / " + total + " lesson quizzes passed";
  $("#wallet").textContent = save.points + " points";
}
function hunger() {
  const elapsed = Math.max(0, Math.floor((Date.now() - save.pet.at) / (4 * hour)));
  return Math.max(0, save.pet.fullness - 5 * elapsed);
}
function updatePet(force = true) {
  const fullness = hunger();
  if (!force && displayedFullness === fullness) return;
  displayedFullness = fullness;
  const mood = fullness <= 25 ? "sad" : fullness <= 50 ? "hungry" : "happy";
  $("#pet-face").classList.toggle("sad",mood === "sad");
  $("#pet-label").textContent = "Pip · " + mood;
  $("#pet-status").textContent = "Fullness " + fullness + "% · " + save.points + " points available";
  $("#fullness").value = fullness;
  $("#food").replaceChildren();
  foods.forEach(food => {
    const row = add($("#food"),"div",null,"food-item");
    const description = add(row,"div");
    add(description,"strong",food.name);
    add(description,"small","Restores up to " + food.boost + "% fullness");
    button(row,food.cost + " points", () => {
      const level = hunger();
      if (level === 100) return showPetMessage("Pip is already full.");
      if (save.points < food.cost) return showPetMessage("Earn more points from lesson and daily quizzes.");
      save.points -= food.cost;
      save.pet = {fullness:Math.min(100,level + food.boost),at:Date.now()};
      persist();
      updateProgress();
      updatePet();
      showPetMessage("Pip ate " + food.name.toLowerCase() + ".");
      $("#close-pet").focus();
    }).setAttribute("aria-label", "Feed Pip " + food.name + " for " + food.cost + " points");
  });
}
function showPetMessage(message) { $("#pet-message").textContent = message; }
function togglePet(open) {
  $("#pet-shop").hidden = !open;
  $("#pet-toggle").setAttribute("aria-expanded",String(open));
  if (open) {
    updatePet();
    $("#close-pet").focus();
  } else {
    $("#pet-toggle").focus();
  }
}
$("#pet-toggle").onclick = () => togglePet($("#pet-shop").hidden);
$("#close-pet").onclick = () => togglePet(false);
$("#pet-shop").addEventListener("keydown", event => {if (event.key === "Escape") togglePet(false);});

function shuffle(items, seedText) {
  let seed = 2166136261;
  for (const char of seedText) seed = Math.imul(seed ^ char.charCodeAt(0),16777619);
  const result = [...items];
  for (let i=result.length-1; i>0; i--) {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    const j = seed % (i+1);
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}
function quiz(parent, entries, seed, onScore) {
  const form = add(parent,"form");
  const checks = entries.map(([prompt,correct,a,b,c,explanation], index) => {
    const field = add(form,"fieldset");
    add(field,"legend",prompt);
    const options = shuffle([correct,a,b,c],seed + index);
    options.forEach(option => {
      const label = add(field,"label");
      const radio = add(label,"input");
      radio.type = "radio";
      radio.name = "q-" + index;
      radio.required = true;
      radio.value = option;
      add(label,"span",option);
    });
    const feedback = add(field,"p",null,"feedback");
    return {correct,explanation,feedback,field};
  });
  add(form,"button","Check answers","primary").type = "submit";
  const status = add(form,"p",null,"feedback");
  status.setAttribute("role","status");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const selections = new FormData(form);
    let score = 0;
    checks.forEach(({correct,explanation,feedback,field},index) => {
      const right = selections.get("q-" + index) === correct;
      score += Number(right);
      field.dataset.result = right ? "correct" : "review";
      feedback.textContent = (right ? "Correct. " : "Review. ") + explanation;
    });
    status.textContent = score + " / " + checks.length + " correct. " + onScore(score);
  });
}
function earn(bucket,id,points) {
  if (save[bucket][id]) return "Points already earned.";
  save[bucket][id] = true;
  save.points += points;
  persist();
  updateProgress();
  updatePet();
  return "+" + points + " points.";
}
function drawNotes(list) {
  const index = current();
  const lesson = list[index];
  const tools = add(content,"div",null,"lesson-tools");
  const picker = add(tools,"select");
  picker.setAttribute("aria-label","Lesson page");
  list.forEach((item,i) => add(picker,"option",(i+1) + ". " + item.title.replace(/^\d+\.\s+/,"")).value = i);
  picker.value = index;
  function jump(i, which) {
    save.cursors[courseIndex()] = i;
    persist();
    render();
    const controls = content.querySelector(".lesson-tools");
    const target = which ? [...controls.querySelectorAll("button")].find(node => node.textContent === which) : controls.querySelector("select");
    if (target && !target.disabled) target.focus();
    else controls.querySelector("select").focus();
  }
  picker.onchange = () => jump(Number(picker.value));
  button(tools,"Previous lesson", () => jump(index-1,"Previous lesson")).disabled = index === 0;
  button(tools,"Next lesson", () => jump(index+1,"Next lesson")).disabled = index === list.length-1;
  const layout = add(content,"div",null,"reader");
  const article = add(layout,"article",null,"panel note");
  add(article,"p","Lesson " + (index+1) + " of " + list.length,"kicker");
  add(article,"h2",lesson.title);
  lesson.sections.forEach(([heading,body]) => {
    const section = add(article,"section");
    add(section,"h3",heading);
    add(section,"p",body);
  });
  const references = add(article,"details",null,"lesson-references");
  add(references,"summary","Course references");
  const referenceList = add(references,"ul");
  link(add(referenceList,"li"),"Amrita R25 syllabus",outline + "#page=" + sourcePages[courseIndex()]);
  courseReferences[courseIndex()].forEach(([label,url]) => link(add(referenceList,"li"),label,url));
  const side = add(layout,"section",null,"panel quiz-card");
  add(side,"h2","Check understanding");
  const reward = add(side,"p",save.solved[key(index)] ? "Passed · points earned" : "Earn 10 points on your first correct answer.","kicker");
  quiz(side,[lesson.quiz],key(index),score => {
    if (!score) return "Try again after reviewing the lesson.";
    reward.textContent = "Passed · points earned";
    return earn("solved",key(index),10);
  });
}
function drawDaily(list) {
  const date = day();
  const index = courseIndex();
  const id = date + "/" + index;
  const panel = add(content,"section",null,"panel");
  add(panel,"h2","Daily quiz");
  add(panel,"p",date + " · India time · up to 20 points per subject","kicker");
  const sequence = list.map((_,i) => i);
  const origin = shuffle(sequence,selector.value);
  const calendarDay = Math.floor((Date.now() + 5.5 * hour) / (24 * hour));
  const start = calendarDay % list.length;
  const selection = Array.from({length:Math.min(5,list.length)},(_,i) => list[origin[(start+i)%list.length]].quiz);
  quiz(panel,shuffle(selection,id),id,score => score === selection.length ? earn("daily",id,20) : "Answer every question correctly to earn today's points.");
}
function drawPractice(list) {
  add(content,"h2","Practice questions");
  const grid = add(content,"div",null,"practice-list");
  list.forEach(({title,recall:[prompt,answer]}) => {
    const card = add(grid,"article",null,"panel");
    add(card,"h3",title);
    add(card,"p",prompt);
    const details = add(card,"details");
    add(details,"summary","Show solution");
    add(details,"p",answer);
  });
}
function drawRecall(list) {
  const flagged = save.review || {};
  const all = list.map((_, index) => index);
  const review = all.filter(index => flagged[key(index)]);
  const deck = reviewOnly ? review : all;
  const toolbar = add(content,"div",null,"recall-toolbar");
  const filter = button(toolbar,reviewOnly ? "Show all cards" : "Review again (" + review.length + ")", () => {
    reviewOnly = !reviewOnly;
    render();
    content.querySelector(".recall-toolbar button").focus();
  });
  filter.setAttribute("aria-pressed",String(reviewOnly));
  if (!deck.length) {
    add(content,"p","Mark cards for review and they’ll appear here.","panel");
    return;
  }
  if (!deck.includes(recall)) recall = deck[0];
  const position = deck.indexOf(recall);
  const {title,recall:[prompt,answer]} = list[recall];
  const picker = add(toolbar,"select");
  picker.setAttribute("aria-label","Recall card");
  deck.forEach(index => {add(picker,"option",list[index].title).value = index;});
  picker.value = recall;
  function move(index, focusTarget) {
    recall = index;
    render();
    content.querySelector(focusTarget)?.focus();
  }
  picker.onchange = () => move(Number(picker.value),".recall-toolbar select");

  const slide = add(content,"article",null,"paper-slide");
  slide.tabIndex = -1;
  add(slide,"p","Card " + (position+1) + " of " + deck.length,"kicker");
  add(slide,"h2",title.replace(/^\d+\.\s+/,""));
  const summary = add(slide,"section",null,"recall-note");
  add(summary,"h3","Remember");
  add(summary,"p",recallNotes[courseIndex()][recall]);
  const challenge = add(slide,"section",null,"recall-challenge");
  add(challenge,"h3","Test yourself");
  add(challenge,"p",prompt);
  const answerText = add(challenge,"p",answer,"recall-answer");
  answerText.id = "recall-answer";
  answerText.hidden = true;
  const reveal = button(challenge,"Reveal answer", () => {
    answerText.hidden = !answerText.hidden;
    reveal.textContent = answerText.hidden ? "Reveal answer" : "Hide answer";
    reveal.setAttribute("aria-expanded",String(!answerText.hidden));
  },"primary");
  reveal.setAttribute("aria-controls",answerText.id);
  reveal.setAttribute("aria-expanded","false");

  const points = topicMaps.find(([pattern]) => pattern.test(title))?.[1];
  if (points) {
    const details = add(slide,"details");
    add(details,"summary","Show worked concept map");
    const map = add(details,"figure",null,"study-map");
    const steps = add(map,"ol");
    points.forEach(([heading,description]) => {
      const step = add(steps,"li");
      add(step,"strong",heading);
      add(step,"p",description);
    });
  }
  const controls = add(slide,"div",null,"controls");
  const advance = (delta,focusTarget) => move(deck[(position+delta+deck.length)%deck.length],focusTarget);
  button(controls,"Previous card",() => advance(-1,".recall-prev"),"recall-prev");
  button(controls,"Next card",() => advance(1,".recall-next"),"recall-next");
  const index = recall;
  button(controls,flagged[key(index)] ? "Remove from review" : "Mark for review", () => {
    save.review ??= {};
    if (save.review[key(index)]) delete save.review[key(index)];
    else save.review[key(index)] = true;
    persist();
    render();
    (content.querySelector(".recall-flag") || content.querySelector(".recall-toolbar button")).focus();
  },"recall-flag");
  button(controls,"Open full notes", () => {
    save.cursors[courseIndex()] = index;
    mode = "notes";
    persist();
    render();
    content.querySelector(".lesson-tools select").focus();
  });
  slide.addEventListener("keydown",event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      advance(event.key === "ArrowLeft" ? -1 : 1,".paper-slide");
    }
  });
}
function drawPapers() {
  const panel = add(content,"section",null,"panel");
  add(panel,"h2","Past papers and exam practice");
  add(panel,"p","Verified previous-year papers for this course are not available in this library yet.");
  const resources = add(panel,"p");
  link(resources,"Official Amrita syllabus",outline);
  resources.append(" · ");
  link(resources,"Amrita Student Helpdesk","https://support.onlineamrita.com/");
  add(panel,"h3","Original exam-style practice");
  examPractice[courseIndex()].forEach(([prompt,answer]) => {
    const detail = add(panel,"details");
    add(detail,"summary",prompt);
    add(detail,"p",answer);
  });
}
function render() {
  const list = pages();
  buttons.forEach(node => node.setAttribute("aria-pressed",String(node.dataset.mode === mode)));
  content.replaceChildren();
  updateProgress();
  if (!list.length) {
    add(content,"p","This subject has no lesson data.");
    return;
  }
  ({notes:drawNotes,daily:drawDaily,practice:drawPractice,recall:drawRecall,papers:drawPapers})[mode](list);
}
titles.forEach(title => add(selector,"option",title));
selector.selectedIndex = save.lastSubject ?? 0;
selector.onchange = () => {
  save.lastSubject = courseIndex();
  recall = 0;
  reviewOnly = false;
  persist();
  render();
};
buttons.forEach(node => node.onclick = () => {
  if (mode !== node.dataset.mode) {
    mode = node.dataset.mode;
    render();
  }
});
$("#export").onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(save,null,2)],{type:"application/json"}));
  const file = document.createElement("a");
  file.href = url;
  file.download = "bca-study-progress.json";
  file.click();
  setTimeout(() => URL.revokeObjectURL(url),0);
};
$("#import").onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const incoming = JSON.parse(await file.text());
    if (!validate(incoming)) throw new Error("Invalid backup");
    if (!window.confirm("Replace saved study progress with this backup?")) return;
    save = incoming;
    selector.selectedIndex = save.lastSubject ?? 0;
    recall = 0;
    reviewOnly = false;
    persist("Progress restored from backup.");
    render();
    updatePet();
  } catch {
    $("#save-status").textContent = "Could not read this progress backup.";
  } finally {
    event.target.value = "";
  }
};
setInterval(() => {
  const today = day();
  if (shownDay !== today) {
    shownDay = today;
    if (mode === "daily") render();
  }
  updatePet(false);
},60000);
persist();
render();
updatePet();
