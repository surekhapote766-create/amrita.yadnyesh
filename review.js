const reviewMaps = [
  [["Understand","Identify input, output and constraints"],["Design","Write pseudocode or choose a data structure"],["Verify","Trace normal, boundary and invalid inputs"]],
  [["Input","Capture signals, text or stored records"],["Process","Instructions work on data in memory"],["Output","Display, transmit or store the result"]],
  [["Represent","Define variables and units"],["Calculate","Choose a model and solve"],["Interpret","Check assumptions and explain the result"]],
  [["Plan","Set a measurable objective"],["Act","Organize, staff and direct the work"],["Review","Compare performance with the objective"]],
  [["Purpose","Decide what the audience should understand or do"],["Message","Choose a structure, tone and medium"],["Feedback","Check understanding and revise"]]
];

const examPractice = [
  [
    ["An attendance system accepts a list of marks. Design an algorithm that reports the count of valid marks and their mean. Handle an empty list and values outside 0–100.", "6 marks. Specify valid input and return values (1), initialize count and sum (1), traverse and validate each mark (2), guard division by zero (1), and show a test case such as [40, 110, 60] → count 2 and mean 50 (1)."],
    ["Compare linear search with binary search. Trace binary search for 23 in [2, 8, 15, 23, 31, 46, 59].", "6 marks. Explain the sorted-input condition (1), state linear and binary worst-case growth (2), describe how bounds change (2), and report that 23 is at index 3 on the first comparison (1)."],
    ["Design a program to count each word in a text file, ignoring case. Explain your data structure and how you would test empty and repeated input.", "6 marks. Use a context manager to read the file (1), tokenize and normalize words (2), use a dictionary count (1), and describe an empty and a repeated-word test (2)."]
  ],
  [
    ["Explain how the CPU, RAM and persistent storage cooperate when you open and save a spreadsheet.", "6 marks. Distinguish permanent storage, working memory and the processor (3), describe loading the application and data (1), indicate that the CPU executes instructions on working data (1), and explain writing changes back to storage (1)."],
    ["Convert the hexadecimal value 3D to binary and decimal. Explain why hexadecimal is convenient for representing bytes.", "6 marks. Convert 3 and D to 0011 and 1101 respectively (2), combine into 00111101 (1), calculate 3 × 16 + 13 = 61 (2), and explain that each hex digit represents exactly four bits (1)."],
    ["A classmate receives a message asking them to share a verification code. Describe a safe response and identify two signs of a deceptive request.", "5 marks. Explain why the code grants access (1), identify signs such as urgency or an unusual request (2), verify through a trusted independent channel (1), and report the message without replying or handing over the code (1)."]
  ],
  [
    ["Two internet plans charge 200 + 4x and 100 + 6x rupees for x GB. Calculate the break-even point and identify when each plan is cheaper.", "6 marks. State x ≥ 0 (1), set up equality (1), solve x = 50 (2), compare costs on either side (1), and identify equal charges of ₹400 at 50 GB (1)."],
    ["Compare two commuting routes using a small dataset of travel times. Explain when a median is more informative than a mean, and choose a suitable plot.", "6 marks. Define units and groups (1), state the effect of an extreme delay on the mean (2), explain median robustness (1), and choose comparable box plots or dot plots with a reason (2)."],
    ["A measurement is normally distributed with mean 40 and standard deviation 5. Find the z-score of 50 and explain what changes for the mean of 25 independent readings.", "6 marks. Compute z = (50 − 40)/5 = 2 (2), keep the sampling mean at 40 (1), find standard error 5/√25 = 1 (2), and distinguish individual readings from sample means (1)."]
  ],
  [
    ["A customer service team misses its response-time target. Apply the control process and recommend a change that can be evaluated.", "6 marks. Define the standard (1), measure actual results (1), locate deviations and investigate causes (2), recommend a specific correction (1), and define how it will be evaluated (1)."],
    ["Compare Taylor, Fayol and Weber. Explain one setting where each approach offers a useful insight.", "9 marks. Describe work methods and measurement, general administrative functions and principles, and rule-based authority respectively (6), then provide one justified application for each (3)."],
    ["A project manager must use staff from several departments. Explain one benefit, one risk, and two safeguards of a matrix structure.", "6 marks. State cross-functional resource sharing (1) and the risk of competing priorities (1), then explain two safeguards such as priority agreements and escalation rules (4)."]
  ],
  [
    ["Write a professional email asking a teacher to clarify the requirements for an upcoming presentation.", "6 marks. Use a specific subject and professional greeting (2), identify the work and ask focused questions (2), use concise courteous language and an appropriate closing (2)."],
    ["Plan a 60-second self-introduction video for a data-science internship. Explain how you will make your claims credible.", "6 marks. Give a concise opening (1), explain your relevant interests and skills with a specific project or result (2), connect to the intended role and close clearly (2), and identify a delivery choice such as pacing or eye contact (1)."],
    ["Rewrite 'I am good at data analysis' for a résumé and explain how you would adapt it for LinkedIn.", "6 marks. Write an achievement-focused bullet with an action, context and verifiable result (3). Explain how the public profile can add context, relevant keywords and networking purpose while keeping claims consistent (3)."]
  ]
];
const topicMaps = [
  [/flowchart|pseudocode/i,[["Input","Read x and y"],["Decision","Is x ≥ y?"],["Output","Return x on yes, y on no"]]],
  [/loop|iteration/i,[["Initialize","Set counter and accumulator"],["Repeat","Test condition, process item, update state"],["Stop","Return when the condition is false"]]],
  [/recursion/i,[["Base case","Return a value directly"],["Smaller call","Reduce the problem at every call"],["Unwind","Combine results as calls return"]]],
  [/binary search|searching/i,[["Bounds","Start with the whole sorted range"],["Midpoint","Compare the middle element to the target"],["Discard","Keep only the possible half"]]],
  [/spreadsheet|excel|formula/i,[["Input cell","B2 contains a taxable amount"],["Formula","=B2*$E$1 keeps the rate fixed"],["Output cell","Copy down and verify the results"]]],
  [/binary|number systems/i,[["16 + 0","The first two bits in 10110"],["4 + 2 + 0","The final three bits"],["22","Sum the occupied place values"]]],
  [/operating system|process management/i,[["Program","Instructions stored on disk"],["Process","Running program with its own state"],["Scheduler","Assigns CPU time to runnable work"]]],
  [/modelling|modeling/i,[["Reality","A taxi charges a base fare and a distance fee"],["Model","Cost = base fare + rate × distance"],["Validation","Compare a calculated fare against the actual bill"]]],
  [/inequalit/i,[["Isolate","Move terms to separate the variable"],["Check the sign","Reverse the comparison when dividing by a negative"],["Interpret","Test a value inside and outside the solution interval"]]],
  [/central limit|sampling distribution/i,[["Population","Measurements form the original distribution"],["Samples","Draw equally sized independent samples"],["Sample means","Means cluster more tightly as sample size grows"]]],
  [/control (process|systems)|controlling/i,[["Standard","Set a measurable target"],["Comparison","Measure performance and identify deviations"],["Correction","Act on the cause and measure again"]]],
  [/staffing|recruitment|selection/i,[["Recruit","Attract a suitable pool of applicants"],["Select","Assess evidence against job requirements"],["Place","Assign the successful candidate and orient them"]]],
  [/planning|objectives/i,[["Objective","Describe a measurable outcome and deadline"],["Alternatives","Compare feasible actions against the objective"],["Follow-up","Assign responsibility and review progress"]]],
  [/e-?mail/i,[["Subject","Tell the reader why the email matters"],["Opening","State the request and provide brief context"],["Closing","Identify the next action and thank the reader"]]],
  [/pitch|self-intro/i,[["Opening","Name your role or goal"],["Evidence","Show a relevant skill with a specific example"],["Close","Connect it to the audience and next step"]]],
  [/résumé|resume|biodata/i,[["Role","Identify the skills the employer needs"],["Evidence","Select relevant, verifiable achievements"],["Bullet","Lead with action and include a result"]]]
];
