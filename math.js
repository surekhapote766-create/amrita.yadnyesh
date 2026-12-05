window.library['Foundations of Applied Mathematics - I'] = [
{
title:"1. From real questions to mathematical models",
sections:[
["Unit I · Define the decision","A mathematical model is a purposeful representation of a system. Begin by asking what decision the model should support and what outcome should be predicted or optimized. A delivery planner may need an arrival estimate, which depends on distance, traffic and stop duration. A first model might use only distance and average speed. This simplifies the analysis and gives a baseline to test, while the neglected factors become possible explanations for error. State the intended audience, range of operation and desired accuracy before selecting a formula."],
["Variables, parameters, units and assumptions","A variable can change between observations, such as trip distance. A parameter is fixed within a particular model run, such as the assumed speed. An assumption explains what must be approximately true for the relationship to apply, such as steady speed throughout the journey. Use variables with explicitly named units. If distance is in kilometres and speed is in kilometres per hour, their quotient is hours. Adding a quantity in hours to a quantity in minutes requires conversion. Constraints describe allowable values and may come from mathematics, measurements or policy."],
["Worked model · Trip time and validation","Let d be kilometres and T be minutes. Assume speed 30 km/h and five minutes to park. The model is T = 2d + 5 because 60/30 = 2 minutes per kilometre. For 9 km, predict 23 minutes. If the actual time is 29 minutes, the residual actual minus predicted is +6 minutes. Collect residuals for multiple trips, plot them by distance and time of day, and look for a pattern. A persistent positive residual during rush hour suggests an omitted predictor. Test a revised model on trips that did not determine its parameters."],
["Modeling roadmap","Data visualization reveals the pattern, algebra expresses and solves the relation, functions represent its input–output rule, and probability quantifies uncertainty. Distinguish interpolation within observed distances from extrapolation to routes or ranges for which the assumptions may fail."]
],
quiz:["A trip model predicts 23 minutes and the observed time is 29 minutes. What is actual minus predicted?","+6 minutes","−6 minutes","52 minutes","23 minutes","29 − 23 = 6 minutes. The model underestimated the observed time."],
recall:["What is a model assumption?","A condition treated as approximately true to make the model usable. State it explicitly and revisit it when the model fails."]
},
{
title:"2. Build, compare and audit a practical model",
sections:[
["Unit I · Translate constraints","Write down the quantities you control, the quantities supplied, and the conditions an answer must satisfy. A mobile-data plan might charge a fixed fee and a fee for each gigabyte. Define x as gigabytes used during one billing period. A sensible domain is x ≥ 0, possibly restricted to whole numbers if the billing rule rounds up. A model with a fixed rate assumes no discounts or overage thresholds. If the price changes after a threshold, specify a separate formula for each range and check that the boundary belongs to the intended range."],
["Worked comparison · Two tariff plans","Suppose plan A costs 300 + 40x rupees and B costs 500 + 15x rupees. Equality gives 300 + 40x = 500 + 15x, so 25x = 200 and x = 8 GB. At x = 5, A costs 500 and B costs 575. At x = 10, A costs 700 and B costs 650. The coefficient of x has units rupees per gigabyte and measures the incremental cost. The constant is the fixed monthly fee. Compare the lines visually: the cheaper line at a given x lies lower on the cost axis."],
["Sensitivity and feasibility","If the provider changes A’s rate from 40 to 45, the rate gap rises from 25 to 30 and the break-even usage falls to 200/30, about 6.67 GB. A small change in a parameter can change the decision near a threshold. Document whether the answer is exact, rounded or conditional on assumptions. If usage can only be integer gigabytes, compare the two feasible integers on either side rather than reporting a fractional usage as an attainable plan choice."],
["How to communicate the result","Name the inputs and units, show the equation, give a recommendation for each range, and list limitations such as taxes, tied prices or usage caps. Preserve raw observations and compare a model’s predictions with recorded bills before applying it to a new plan."],
],
quiz:["At what usage do 300 + 40x and 500 + 15x give equal costs?","8 GB","5 GB","10 GB","12.5 GB","Subtracting 15x and 300 on both sides gives 25x = 200."],
recall:["What is a break-even point?","An allowed input where competing models produce the same value."]
},
{
title:"3. Observe, record and clean data",
sections:[
["Unit II · Rows, columns and measurement","A dataset records observations on units such as students, days or devices. In a tidy table, each row is usually one observational unit, each column one variable, and each cell one value. A row containing one student on one date uses a student–date key. Record units in a data dictionary, define categories and store an observation date or collection rule so the table is interpretable later. Quantitative variables measure amounts or counts; categorical variables label groups. Categories such as education levels may have a natural order, while colours do not."],
["Missing values and consistency","A blank means the value is unavailable or unrecorded. A zero is an observed number. Replacing a missing mark with zero without a stated rule can lower a mean incorrectly. Keep an untouched raw copy and make cleaning reproducible. Standardize categories like 'South', ' south ' and 'SOUTH' when they have the same meaning. Check duplicates against the intended key before dropping them. Two rows for one student may be legitimate if they refer to different dates. Preserve leading zeros in identifier fields and avoid relying on spreadsheet auto-formatting to preserve IDs or dates."],
["Worked example · Class data","A marks dataset includes 42, 0, blank and 31. If the assessment uses marks out of 50, the recorded values are all valid and the mean of available marks is (42 + 0 + 31)/3 = 24.33. Record the number available and the number missing alongside the mean. A later entry of 84 could mean 84 percent instead of 84 marks; inspect the original source before changing it. A marks column whose rows mix counts and percentages cannot be summarized meaningfully until units are reconciled."],
["Bias and scope","A table of volunteers reflects who responded. Extending its results to every student requires a sampling argument. Record population, collection window, inclusion criteria and sample size. A reproducible cleanup can improve consistency, but it cannot repair all sampling flaws."]
],
quiz:["What should you do with a blank mark whose meaning is unknown?","Keep it missing and check the source","Convert it to zero automatically","Replace it with the largest mark","Remove all other marks from that student","A missing value and a measured zero have different meanings."],
recall:["Which table properties should a data dictionary record?","Variable meaning, allowed values, units, missing-value conventions and identifying keys."]
},
{
title:"4. Single-variable visualization",
sections:[
["Unit II · Choose a display from variable type","Use a frequency table or bar chart for categories. Bars are separated to show categories are distinct and their order may be arbitrary unless categories are ordinal. Use a histogram for a quantitative distribution grouped into contiguous intervals. Display a numerical axis with units. With equal-width bins, frequency may be plotted directly; with unequal widths, use frequency density so that bar area, rather than height alone, represents frequency. With very small samples a dot plot reveals individual values more clearly than a histogram."],
["Worked example · Distribution of marks","For marks 2, 3, 3, 4, 8, 9, make bins [0, 4), [4, 8), [8, 12). The counts are 3, 1 and 2. The observation 4 belongs in the second bin and 8 belongs in the third, because each interval includes its lower endpoint and excludes its upper endpoint. A width change alters the shape of a histogram. Report binning or try a second sensible width before treating a particular bump as a reliable feature."],
["Box plots, unusual values and scale","A box plot marks the median and spans the first to third quartiles. The interquartile range is Q3 − Q1. In a common convention, whiskers extend to observed values within 1.5 times the IQR beyond the quartiles; observations farther out appear separately. Such a point may be a valid rare observation or a bad measurement; inspect context. Software tools can use different quartile definitions when sample size is small. Use a zero baseline for ordinary bar lengths and label deliberate changes in axis scale. Pie charts show relative shares but small differences are usually easier to compare with a bar chart."],
["Read and describe","Before interpreting, name the variable, unit, sample size and axis. For numeric data describe centre, spread, skew and unusual values. For categorical data describe counts or proportions and state their denominator."]
],
quiz:["Using bins [0, 4), [4, 8), [8, 12), which bin contains 8?","[8, 12)","[4, 8)","[0, 4)","Both [4, 8) and [8, 12)","The bracket includes 8 in the last bin; the parenthesis excludes it from the preceding bin."],
recall:["When is frequency density useful?","For unequal-width histogram bins, use frequency divided by width so bar area represents frequency."]
},
{
title:"5. Multiple variables, plots and confounding",
sections:[
["Unit II · Match the plot to the relationship","Use a scatter plot when each observational unit has paired numerical values such as study hours and mark. A point represents one unit, and the horizontal axis often shows the explanatory variable. Use a line plot when observation order or time is meaningful, with missing intervals represented honestly. For a numeric outcome across a few groups, compare box plots or individual point clouds on the same scale. For two categorical variables, use a contingency table or a grouped bar chart and show which totals the proportions use."],
["Compare direction, form and exceptions","A scatter cloud trending upward suggests a positive association, downward a negative association. Curvature can show a changing rate even when a straight-line trend summarizes it poorly. Observe spread and groups as well as direction. Correlation summarizes linear association on a scale from −1 to +1. It can be sensitive to unusual observations, is undefined for a constant variable, and a value near zero does not rule out strong nonlinear association. A symmetric curve such as y = x² may have zero linear correlation around x = 0."],
["Worked example · Different denominators","In class A, 18 of 20 students passed; in class B, 36 of 50 passed. Class B has a larger number of passes, while A has the greater pass rate, 90% versus 72%. Ask whether the question concerns absolute counts or comparative rates. If one class used easier assignments or had higher prior attainment, a difference in rates is not automatically an effect of teaching. A confounder is a variable associated with both the explanatory factor and the outcome, which can distort an observed comparison."],
["Practical interpretation","Use common scales across groups and label missing data. Include actual points for small datasets, where possible. State that a relationship is observed unless the design supports a causal claim. A graph can suggest a hypothesis to evaluate through a better comparison or experiment."]
],
quiz:["Class A has 18 passes from 20 and class B has 36 from 50. Which has the higher pass rate?","Class A at 90%","Class B at 90%","Class B because 36 is larger","Both at 72%","The class totals are different. Compare 18/20 and 36/50."],
recall:["What belongs on a scatter plot?","One point per matched observation, with a measured numeric variable and its units on each axis."]
},
{
title:"6. Excel for observational tables and graphs",
sections:[
["Unit II · Workbook structure","Use a data sheet for the recorded table, a calculation area for formulas, and a chart area for conclusions. Identify the header row and keep each field consistent. Enter a formula starting with =. A relative reference such as B2 moves when copied; an absolute reference such as $B$2 stays fixed. A mixed reference fixes one part. Use a named column or table if you expect the data to grow. Formatting as a percentage changes display, while multiplying by 100 changes the underlying numeric value."],
["Worked example · Marks and percentages","Put scores 18, 22 and 24 in B2:B4 and the maximum 25 in E1. In C2 enter =B2/$E$1 and fill downward. Format C2:C4 as percentages to get 72%, 88% and 96%. The numerator moves to B3 and B4 while E1 remains fixed. Use =AVERAGE(B2:B4) for the average score, =MEDIAN(B2:B4) for the middle value and =COUNT(B2:B4) to count numeric observations. If a cell is blank, check the denominator before interpreting the result. If maxima differ by row, record the corresponding maxima in a separate column."],
["Chart and validation","Select both columns for paired data and choose a scatter chart; Excel line charts often treat horizontal values as labels rather than numerical positions. Give axes titles and units. Recalculate a couple of rows by hand to verify references; test a zero, a blank and a maximum value. Sorting a single column independently can separate related values. Select the full table or use table-based sorting to keep rows intact. Formula errors can arise from leading/trailing characters, digit strings stored as text, blank denominators and unrelated data included in ranges."],
["Reproducibility","Write out the data source and transformation steps. Apply validation bounds to mark entry and use a separate flag for missing values. Retain the raw table for checking future corrections."]
],
quiz:["Which formula keeps the maximum in E1 fixed when copied down from row 2?","=B2/$E$1","=B2/E1","=$B$2/E1","=$B$2/$E$1","The divisor is the fixed cell and the numerator should advance by row."],
recall:["What is an absolute cell reference?","A reference with a dollar sign before both column and row, such as $E$1."]
},
{
title:"7. Python, Jupyter and simple data structures",
sections:[
["Unit II · Notebook workflow","A Jupyter notebook alternates code cells with Markdown explanations. Record the question, input data, computations and interpretation in a readable order. Each executed cell can change the kernel’s memory, so a notebook that worked through ad hoc execution may fail after a restart. Restart and run all cells from top to bottom before trusting or sharing a result. Put imports and inputs near the top, and keep transformations visible. Python uses zero-based indexes and case-sensitive names. A list is ordered and mutable, a tuple is ordered and immutable, and a dictionary associates unique keys with values."],
["Worked example · Count versus sum","For scores = [12, 15, 18], len(scores) gives 3 and sum(scores) gives 45. The mean is sum(scores)/len(scores), which is 15. Check if scores is empty before dividing. Store rows as dictionaries such as {'hours': 2, 'mark': 12} so column meaning stays visible. The list expression [row['mark'] for row in rows] extracts a single variable. When pairing lists through zip, unequal lengths silently stop at the shorter list. Check equal lengths or retain paired observations in one row structure."],
["Debugging and presentation","Record units in variable names or accompanying text. Inspect a sample of rows and test integer, decimal and missing values. Do not append a string as a number without conversion. In a notebook, show a small table or plot alongside the computed output so a reader can reason about whether the quantity is plausible. A reference to a previous state can be misleading, especially after changing a cell that defines an input."],
["Transfer to data-science work","Use pure functions for reusable calculations if the same logic occurs repeatedly. Keep source values distinct from derived values. Package versions and a fixed random seed can aid reproducibility when computations involve random simulation."]
],
quiz:["What should you do to prove a notebook works independently of its hidden kernel state?","Restart the kernel and run all cells in order","Execute only the last cell twice","Delete Markdown cells","Rename each variable without rerunning","A fresh kernel exposes variables or imports missing from the notebook's written execution order."],
recall:["What does a sample list index of 0 select?","The first element."]
},
{
title:"8. NumPy, SymPy and Matplotlib",
sections:[
["Unit II · Separate the tools by job","NumPy performs numeric operations over arrays; SymPy manipulates exact symbolic expressions; Matplotlib plots data and functions. An array has shape and data type. The shape of a one-dimensional array of three values is (3,), while a 2-by-3 table has shape (2, 3). Use axis=0 to aggregate down rows and obtain one value per column for a two-dimensional array. Use axis=1 to aggregate across columns and obtain one value per row."],
["Worked example · Vectorized prediction","For x = np.array([0, 1, 2, 3]), defining y = 3*x + 2 yields [2, 5, 8, 11]. A Python list multiplied by an integer repeats its items; NumPy multiplication scales numerical elements. A NumPy calculation may use approximate floats. In SymPy, define x = symbols('x') and use solve(Eq(3*x + 2, 11), x) to obtain the exact answer x = 3. Using a symbolic Rational for 1/3 preserves the exact fraction where the Python expression 1/3 creates a floating-point value."],
["Visualize and check","With Matplotlib, create a figure and axes; use ax.plot(x, y) for ordered curve points or ax.scatter(x, y) for paired observations. Label both axes and choose intervals that cover the model's valid domain. Plot computed points separately from a model fit when both appear. A plotted function uses finitely many sample points, so check for discontinuities and excluded input values before joining points with a line. A plot can suggest roots and intersections; confirm exact answers algebraically or symbolically."],
["Method check","For x = [0, 1, 2, 3], y has slope 3 because each unit increment in x raises y by 3, and intercept 2 because y = 2 at x = 0. Comparing the array, symbolic equation and graph is a fast consistency check."]
],
quiz:["Which tool is best suited to solving an equation in exact symbolic form?","SymPy","Matplotlib","A plain Python list","A scatter chart","SymPy represents symbols, exact fractions and equations directly."],
recall:["What is NumPy's axis=0 reduction on a two-dimensional table?","A calculation down the rows for each column."]
},
{
title:"9. Order of operations and algebraic expressions",
sections:[
["Unit III · Parse before evaluating","Expressions combine quantities using operations, while equations assert that two expressions are equal. Parentheses group computations. Evaluate powers before multiplication or division, then addition and subtraction. Multiplication and division share precedence and usually group left to right; addition and subtraction likewise. In Python, exponentiation is written ** and chains right-associatively. The minus sign can represent subtraction or negation, so write parentheses when squaring a negative number. A variable stands for an input or unknown, a coefficient multiplies a term, and a constant is independent of those variables."],
["Worked example · Watch the grouping","Evaluate −2² + 3(4 − 1). First 4 − 1 = 3. Exponentiation gives 2² = 4, and the external minus gives −4. The product is 3 × 3 = 9, so the result is 5. Replacing −2² with (−2)² would give 4 + 9 = 13. For 6 ÷ 3 × 2, evaluate from left to right to get 4. Write 6 ÷ (3 × 2) if you intend 1. With 4a − 3b where a = −2 and b = −4, substitute with parentheses: 4(−2) − 3(−4) = 4."],
["Equivalent expressions","Distribute multiplication over addition, such as 3(x + 2) = 3x + 6. Like terms have the same variable factors and powers, so 4x + 2x = 6x but 4x + 2x² cannot be combined. Factor common terms to show structure or simplify a formula. 2xy + 4x = 2x(y + 2). For fractions, cancelling a common factor can remove a visible denominator but does not permit an original excluded value. Both x(x + 1)/x and x + 1 agree for x ≠ 0."],
["Check by substitution","A quick substitution catches many algebra mistakes. One matching input does not prove expressions are equal on a whole domain. Checking a domain restriction separately prevents invalid substitutions."]
],
quiz:["What is −2² + 3(4 − 1) under ordinary precedence?","5","13","−13","−5","Square 2 before applying its external minus, then add 9."],
recall:["When may two algebraic terms be combined?","When their variable factors and exponents are identical."]
},
{
title:"10. Bases, exponents and scientific notation",
sections:[
["Unit III · Exponent laws and limits","For integer n > 0, aⁿ multiplies n factors of a. For a nonzero base, a⁰ = 1 and a⁻ⁿ = 1/aⁿ. With a common base, aᵐaⁿ = aᵐ⁺ⁿ and aᵐ/aⁿ = aᵐ⁻ⁿ if a ≠ 0. Raising a power to another power multiplies exponents, so (aᵐ)ⁿ = aᵐⁿ. For positive bases, a^(1/n) is the positive nth root. These power laws do not justify adding exponents across sums, and common real-valued conventions require care when the base is negative or zero."],
["Worked simplification","For x ≠ 0, (2x³)²/(4x) = 4x⁶/(4x) = x⁵. The coefficient 2 is squared along with the variable factor. Evaluate 16^(3/4) by taking the fourth root 2 and cubing it to get 8. Also, 10⁻³ equals 0.001. Check that moving an exponent across a fraction changes the reciprocal when the exponent changes sign."],
["Scientific notation and magnitude","Write a nonzero quantity as c × 10ⁿ where 1 ≤ |c| < 10. For example, 0.00042 = 4.2 × 10⁻⁴. For multiplication, multiply coefficients and add powers. 3.2 × 10⁵ times 4 × 10⁻³ gives 12.8 × 10² = 1.28 × 10³. For addition, first write matching powers: 3.2 × 10⁴ + 5.1 × 10³ = (3.2 + 0.51) × 10⁴ = 3.71 × 10⁴. Use cEn or c e n notation, depending on the tool, to enter scientific notation."],
["Recognize growth","In a fixed-base exponential model, doubling occurs after equal increments of the exponent. In a power rule x², doubling x quadruples the output. Identifying which quantity is the base prevents confusing these two patterns."]
],
quiz:["For x ≠ 0, what is (2x³)²/(4x)?","x⁵","x⁶","2x⁵","x²","The numerator is 4x⁶, so dividing by 4x yields x⁵."],
recall:["What does a negative exponent mean for a nonzero base?","A reciprocal. a⁻ⁿ = 1/aⁿ."]
},
{
title:"11. Solve linear equations and inequalities",
sections:[
["Unit III · Preserve the solution set","Use operations on both sides of an equation to isolate the variable. Adding or subtracting the same quantity, multiplying by a nonzero quantity, and dividing by a nonzero quantity preserve equality. First distribute and combine like terms. An equation that reduces to a true constant statement holds for every allowed input; a contradiction has no solution. Check by substituting into the original equation because testing only a transformed expression may hide a discarded restriction."],
["Worked equation and parameter interpretation","Solve 3(2x − 1) = x + 12. Expand to 6x − 3 = x + 12. Move x terms to one side and constants to the other: 5x = 15. Therefore x = 3. In the original equation both sides equal 15. In application problems, use units throughout and interpret the value. If x counts physical objects, it must typically be a nonnegative integer."],
["Inequality direction and intervals","Multiplying or dividing by a negative number reverses the inequality. For −3x + 7 < 19, subtract 7 to get −3x < 12, then divide by −3 and reverse the sign to get x > −4. The solution is written (−4, ∞), where the parenthesis excludes the boundary. Use a square bracket for an included finite endpoint. To model a budget, cost ≤ budget uses a weak inequality. If 80 + 15q ≤ 135 with q a whole count, q ≤ 55/15, so the maximum feasible q is 3."],
["Boundary check","Choose a boundary value and one point on either side. For x > −4, x = −4 makes the original sides equal and fails the strict inequality, while x = 0 gives 7 < 19 and is included. Compound inequalities using 'and' represent intersections; 'or' represents a union."]
],
quiz:["Which solution is equivalent to −3x + 7 < 19?","x > −4","x < −4","x ≥ −4","x > 4","Dividing by −3 changes the direction of the strict inequality."],
recall:["When does an inequality's direction reverse?","When multiplying or dividing both sides by a negative value."]
},
{
title:"12. Simultaneous linear equations",
sections:[
["Unit III · What a system means","A solution satisfies every equation at once. In two variables, each nondegenerate linear equation is a line. Distinct nonparallel lines cross at one point, distinct parallel lines do not intersect, and equivalent lines share infinitely many solutions. Match the variables across every equation and document units. If a situation provides only one independent relationship for two unknowns, a unique solution cannot usually be inferred without further information."],
["Worked example · Elimination","Two equations give x + y = 7 and 2x + y = 11. Subtract the first equation from the second to obtain x = 4. Substitute in x + y = 7 to get y = 3. Check the second: 2(4) + 3 = 11. By substitution, the first equation gives y = 7 − x and the second 2x + 7 − x = 11. Either method works. When neither variable cancels quickly, multiply one or both equations by nonzero factors to make their chosen coefficients equal or opposite."],
["Application · Find prices","Three notebooks and two pens cost ₹110, and one notebook and two pens cost ₹50. Subtract the second total from the first to isolate two notebooks, equal to ₹60. A notebook costs ₹30, and substituting gives a pen price of ₹10. A price calculation should be checked for nonnegative values and compared with both transactions. If data are rounded or noisy, a contradictory extra equation can indicate measurement error rather than algebra failure."],
["Classify outcomes and test reliability","If elimination produces 0 = 4, there is no exact solution; 0 = 0 means the removed equation was redundant. Very similar line slopes create sensitivity: small measurement errors can move an intersection a long way. Report the numerical solution and the quality of the underlying observations separately."]
],
quiz:["What is the solution to x + y = 7 and 2x + y = 11?","(4, 3)","(3, 4)","(7, 0)","(11, 0)","Elimination gives x = 4; substitution gives y = 3."],
recall:["What does 0 = 4 after valid elimination indicate?","The equations are inconsistent and have no common solution."]
},
{
title:"13. Trigonometry and angle units",
sections:[
["Unit III · Triangle ratios and the circle","In a right triangle relative to angle θ, sine is opposite/hypotenuse, cosine is adjacent/hypotenuse, and tangent is opposite/adjacent. On a unit circle, the point at angle θ measured counterclockwise from the positive x-axis has coordinates (cos θ, sin θ). This extends the definitions beyond acute angles. The radius is 1, so cos²θ + sin²θ = 1. Tangent equals sin θ/cos θ where cosine is nonzero. Draw a labeled triangle or circle before writing ratios."],
["Degrees and radians","One full turn is 360° or 2π radians. Multiply degrees by π/180 to convert to radians and radians by 180/π to convert to degrees. For example, 60° = π/3 and 135° = 3π/4. A radian measures arc length relative to radius, so for θ in radians the arc length is s = rθ. A Python trig function uses radians for standard math-library calls. Use math.radians(degrees) to convert a degree measurement before passing it to sin or cos."],
["Worked example · Height and angle","A vertical mast casts a 12 m shadow and the sun's angle of elevation is 35°. Tangent relates the height h to shadow length, tan(35°) = h/12, so h = 12 tan(35°) ≈ 8.40 m. The prediction assumes level ground and a vertical mast. If you enter 35 directly into a radians-based calculator, you compute a different angle. Check whether the result is plausible: an angle below 45° produces a height less than the adjacent side."],
["Common angles and signs","At 0° the unit-circle point is (1, 0); at 90° it is (0, 1); at 180° it is (−1, 0). At 45° both coordinates equal √2/2. Use the quadrant to determine signs rather than relying on the acute-triangle convention for an obtuse angle."]
],
quiz:["What is 135° in radians?","3π/4","π/3","π/4","4π/3","Multiply 135 by π/180 and simplify."],
recall:["When is tan θ undefined?","When cos θ is zero, such as at π/2 and 3π/2."]
},
{
title:"14. Function domain, range and a graph",
sections:[
["Unit IV · One output per allowed input","A function assigns each input from a stated domain one output in a target set. The input x is independent in a rule such as f(x) = 2x + 3, and y = f(x) is dependent. The range is the set of outputs actually produced. A graph passes the vertical-line test when each allowed x appears with only one y. A circle usually fails as a relation y versus x, but its upper semicircle defines a function when given by an appropriate square root."],
["Determine algebraic and contextual domains","For real-valued expressions a denominator must be nonzero, an even-root radicand must be nonnegative, and a logarithm's argument must be positive. For g(x) = √(x − 1)/(x − 3), require x ≥ 1 and x ≠ 3, giving [1, 3) ∪ (3, ∞). A context can impose further restrictions: you might allow fractional time but require a whole-number count of orders. Some apparent graph gaps represent excluded values introduced by cancellation, so retain restrictions from the original rule."],
["Worked example · Piecewise fee","Suppose a courier charges ₹50 for parcels up to and including 2 kg and ₹50 + 20(w − 2) for w > 2. For w = 1 the fee is ₹50. For w = 3.5 it is ₹80. The rule assigns exactly one fee at w = 2. Sketch a horizontal segment for the first case and an increasing line with gradient 20 for the second. The domain is positive weights and the range is [50, ∞) if there is no weight cap."],
["Read visual features","An x-intercept solves f(x) = 0, and the y-intercept is f(0) if zero is in the domain. An increasing segment has larger y for larger x. Before inferring a trend from a graph, check its axis scale and displayed range. Mark open endpoints for excluded values and closed endpoints for included values."]
],
quiz:["What is the real domain of √(x − 1)/(x − 3)?","[1, 3) ∪ (3, ∞)","[1, ∞)","All real numbers except 3","(1, 3) only","The square root permits x ≥ 1, while the denominator excludes x = 3."],
recall:["What distinguishes a range from a domain?","The domain contains allowed inputs. The range contains outputs actually produced."]
},
{
title:"15. Polynomial, algebraic and rational functions",
sections:[
["Unit IV · Identify the family","A polynomial is a sum of terms aₖxᵏ with nonnegative integer exponents. The degree is the largest exponent with nonzero coefficient. Linear functions have constant slope, quadratics form parabolas, and higher-degree tools such as factors and the leading term help predict shape. Algebraic functions include polynomials, ratios of polynomials and some expressions involving roots. Rational functions restrict values that make the denominator zero. Radical expressions can impose real-domain bounds."],
["Worked example · Factoring and sketching","For f(x) = x² − 4x + 3, factor to (x − 1)(x − 3), so the roots are 1 and 3. Completing the square gives (x − 2)² − 1. The vertex is (2, −1), the axis is x = 2, and the parabola opens upward because the squared coefficient is positive. The y-intercept is (0, 3). The graph is negative between its roots and positive outside them because the two factors have opposite signs between 1 and 3."],
["Rational graph behavior","For r(x) = (x² − 1)/(x − 1), the numerator factors as (x − 1)(x + 1). For x ≠ 1, r(x) = x + 1. Its graph is the line y = x + 1 with a hole at (1, 2). For s(x) = 1/(x − 1), no numerator factor cancels the denominator, and x = 1 is a vertical asymptote. The value tends toward 0 as |x| grows, giving a horizontal asymptote y = 0. A graphing tool may connect across an asymptote if you draw a line through samples near it."],
["Select a representation","Factored form exposes roots, vertex form exposes extrema for quadratics, and expanded form exposes degree and the constant coefficient. Use the version that answers the question most directly."]
],
quiz:["What is the vertex of x² − 4x + 3?","(2, −1)","(−2, 1)","(1, 0)","(0, 3)","Completing the square gives (x − 2)² − 1."],
recall:["What graph feature remains when an excluded denominator factor cancels cleanly?","A removable discontinuity, shown as a hole at the corresponding point."]
},
{
title:"16. Exponential and logarithmic functions",
sections:[
["Unit IV · Multiplicative change","An exponential function has the variable in the exponent, such as P(t) = P₀bᵗ with positive base b and b ≠ 1. Every unit increase in t multiplies the output by b. If b > 1 there is growth, and if 0 < b < 1 there is decay. For P₀ > 0 the standard model remains positive. Compare this to linear change where a constant is added per time unit. Record the time unit, since a weekly rate does not apply directly to input measured in months."],
["Logarithms solve for an exponent","log_b(y) = x means bˣ = y, where y > 0. These inverse functions swap domain and range: bˣ takes all real x and yields positive values, and log_b(x) takes positive x and yields real values. Logarithms turn multiplication into addition: log_b(uv) = log_b(u) + log_b(v), for u,v > 0. Division similarly becomes subtraction and a positive power becomes a multiplier outside the log. Use natural logarithms for convenient change of base: log_b(y) = ln(y)/ln(b). A logarithm does not split over addition."],
["Worked example · Grow beyond a threshold","A count starts at 200 and grows by 10% each month. At 3 months it is 200(1.10)³ = 266.2 in the exponential model. To solve 200(1.10)ᵗ = 300, divide by 200 then take logs: t = ln(1.5)/ln(1.10) ≈ 4.25 months. If the count updates only in whole months, the first month it reaches the threshold is 5. Check both neighboring months when interpreting a rounded time."],
["Interpret validity","An exponential trend with a fixed rate may model an early period rather than an entire lifecycle. Observed data can depart from it when resources, markets or populations change. An inverse result describes the time predicted by this model under its assumptions."]
],
quiz:["How do you isolate t in 200(1.1)ᵗ = 300?","ln(1.5)/ln(1.1)","1.5/1.1","ln(1.1)/ln(1.5)","ln(300)/ln(200)","After dividing by 200, use ln((1.1)ᵗ) = t ln(1.1)."],
recall:["What is the input domain of a real logarithm?","Positive inputs only."]
},
{
title:"17. Trigonometric graphs and periodic models",
sections:[
["Unit IV · Read amplitude, period and shift","Functions sin x and cos x repeat after 2π radians and have range [−1, 1]. The function A sin(B(t − C)) + D has amplitude |A|, fundamental period 2π/|B| when A ≠ 0 and B ≠ 0, horizontal shift C, and midline D. The range is [D − |A|, D + |A|]. If A = 0 or B = 0, this sine function is constant and has no smallest positive period. A negative A reflects the oscillation about the midline. In the corresponding cosine function, t = C is a maximum when A is positive and B ≠ 0. Tangent has period π and vertical asymptotes at odd multiples of π/2 in its parent graph."],
["Worked model · Repeating water depth","Assume a depth oscillates between 2 m and 8 m and returns to its peak every 12 hours, with a peak at time t = 0. The midline is (8 + 2)/2 = 5 and the amplitude is (8 − 2)/2 = 3. Use depth(t) = 5 + 3cos(πt/6). At 0 hours depth is 8 m. At 3 hours, cos(π/2) = 0, so depth is 5 m. At 6 hours, cos π = −1, and depth is 2 m. If measurements show varying peak intervals, a single sinusoid may still be a useful approximation with documented limitations."],
["Choose the angle units","A frequency in cycles per hour multiplied by 2π gives angular frequency in radians per hour. Do not pass a degree-based parameter to a function expecting radians. A graph's horizontal scale should cover at least a full cycle when teaching periodicity and show units and the midline. Identify time values for peak, trough and midline crossings."],
["Distinguish amplitude and peak-to-peak","Peak-to-peak change is 2|A|. The vertical shift moves every value, but it does not change the period. A horizontal shift moves phase, but it does not change maximum or minimum values."]
],
quiz:["What is the period of 5 + 3cos(πt/6)?","12 hours","6 hours","3 hours","2π hours","One cycle occurs when (π/6)t increases by 2π."],
recall:["How do you obtain amplitude from measured extremes?","Divide the difference between the maximum and minimum by two."]
},
{
title:"18. Combine and compose functions",
sections:[
["Unit IV · Arithmetic rules","For functions f and g, the sum is (f + g)(x) = f(x) + g(x). Define difference and product similarly. Use a common input where both functions are defined, and exclude inputs where g(x) = 0 for the quotient f/g. The units must match for adding or subtracting outputs. Multiplication and division may use different units when the resulting unit has a meaningful interpretation. Multiplying a rate in rupees per unit by a quantity in units gives rupees."],
["Composition makes a pipeline","(f ∘ g)(x) = f(g(x)) first applies g and then f. The composition domain requires x in g's domain and g(x) in f's domain. Order normally matters. For f(x) = 2x + 1 and g(x) = x², f(g(x)) = 2x² + 1, while g(f(x)) = (2x + 1)². At x = 2 these equal 9 and 25 respectively. Distinguish composition from multiplication (fg)(x) = (2x + 1)x²."],
["Worked context · Discount and fee","A discount applies d(p) = 0.9p and shipping adds s(p) = p + 100. If shipping is added after the discount, s(d(p)) = 0.9p + 100. If the fee also receives the discount, d(s(p)) = 0.9p + 90. For p = ₹400 the totals are ₹460 and ₹450. State the operation order before forming the equation because the issue is a billing rule rather than an algebra choice."],
["Composition domain check","For f(x) = √x and g(x) = x − 4, f(g(x)) is √(x − 4) and requires x ≥ 4. By comparison, g(f(x)) is √x − 4 and requires x ≥ 0. The value '−4' is outside the radical in the second composition, so it does not restrict the radicand. A flow sketch with labeled inputs and outputs can help identify where a restriction comes from."]
],
quiz:["For f(x) = 2x + 1 and g(x) = x², what is g(f(2))?","25","9","20","10","First f(2) is 5, then g(5) is 25."],
recall:["Which function gets applied first in f ∘ g?","g, the inner function."]
},
{
title:"19. Inverses and graph transformations",
sections:[
["Unit IV · Reverse an input–output rule","An inverse returns the original input for an output in the function's range. To invert a real function across its entire domain, different inputs must produce different outputs. The graph must pass the horizontal-line test. If necessary, restrict the domain. Squaring on all real numbers fails because −2 and 2 both go to 4. On x ≥ 0, the inverse of x² is √x. The domain of an inverse equals the original range, and its range equals the original domain. The exponent −1 in inverse notation is distinct from a reciprocal."],
["Worked inverse · Recover an input","Given f(x) = 3x − 7, set y = 3x − 7 and solve x = (y + 7)/3. Thus f⁻¹(x) = (x + 7)/3. To verify, f(f⁻¹(x)) = 3((x + 7)/3) − 7 = x for all real x. Verify the other composition as well. The graphs are reflections of each other across y = x, since each original point (a, b) corresponds to the inverse point (b, a). In a context, units exchange roles with the input and output."],
["Transform familiar graphs","For g(x) = A f(B(x − h)) + k, shift horizontally by h and vertically by k, scale output by |A|, and scale horizontal distances by 1/|B| when B ≠ 0. Negative A reflects around the transformed horizontal midline and negative B reverses the horizontal orientation around x = h. For example, (x − 3)² + 2 takes the parent parabola's vertex from (0, 0) to (3, 2). The input being subtracted causes the rightward shift because x must advance to 3 to make the parent input zero."],
["Verify with points","Map a known parent point through the transformation and check a limiting or boundary value. A plotted curve can help distinguish a horizontal stretch from a vertical stretch."]
],
quiz:["Which expression is the inverse of f(x) = 3x − 7?","(x + 7)/3","1/(3x − 7)","(x − 7)/3","3x + 7","Undo subtraction by adding 7, then undo multiplication by dividing by 3."],
recall:["How does a function graph relate to its inverse graph?","The coordinates swap, reflecting the graph across y = x."]
},
{
title:"20. Descriptive statistics, centre and spread",
sections:[
["Unit V · Choose a statistic for the shape","The mean is the sum divided by the number of observations. It supports further algebra and reflects every observation, so extreme values can shift it strongly. The median is the middle ordered value, averaging the middle pair for an even number of observations. The mode is a most frequent value and can describe categorical as well as numeric data. A distribution can have multiple modes or no uniquely most frequent value. Report the method, number of observations, units and handling of blanks."],
["Worked example · Waiting times","For wait times 3, 4, 4, 5 and 24 minutes, the mean is 40/5 = 8 minutes, the median is 4 minutes and the mode is 4 minutes. The maximum 24 raises the mean. For the question 'What might a typical customer experience?', the median may be more informative. For aggregate staff utilisation or overall waiting burden, the mean can be useful. Give multiple summaries when they reveal important differences."],
["Spread provides essential context","The range is max minus min. Interquartile range describes the central half. Variance averages squared distance from the mean, with denominator N for an entire population or n − 1 in the usual sample estimator. Standard deviation is the square root of variance and has the original unit. For a population of values 1, 3 and 5, the mean is 3 and squared deviations are 4, 0, 4. The population variance is 8/3 and the standard deviation is √(8/3) ≈ 1.63."],
["Weighted means and grouping","If Course A has 10 students averaging 80 and Course B has 30 averaging 60, the combined mean is (10 × 80 + 30 × 60)/40 = 65. Averaging the two course means directly gives 70 because it treats both groups as equal size. Weight group means by group count when each student is to count equally."]
],
quiz:["What is the median of the wait times 3, 4, 4, 5 and 24?","4 minutes","8 minutes","5 minutes","24 minutes","The third value in the five ordered observations is 4."],
recall:["Why report both centre and spread?","Two datasets can share a typical value yet differ greatly in variation and unusual observations."]
},
{
title:"21. Probability rules, conditional reasoning and independence",
sections:[
["Unit V · Model the experiment","A sample space contains the possible outcomes of an experiment and an event is a subset of that space. Probability lies between 0 and 1 and the complete space has probability 1. Count favorable outcomes over total outcomes only when the outcomes counted are equally likely. The complement rule is P(Aᶜ) = 1 − P(A). For a fair die, P(result ≥ 5) = 2/6 because outcomes 5 and 6 qualify."],
["Overlap and conditional probability","P(A ∪ B) = P(A) + P(B) − P(A ∩ B), because the overlap would otherwise be counted twice. Conditional probability is P(A|B) = P(A ∩ B)/P(B) for P(B) > 0. The conditioning event sets the denominator. Two events are independent if P(A ∩ B) = P(A)P(B). Mutually exclusive events of positive probability cannot be independent because their overlap is zero but the product is positive."],
["Worked examples · Dice and student data","For one fair die let A be even and B be greater than 3. A = {2, 4, 6}, B = {4, 5, 6}, and the intersection is {4, 6}. Thus P(A ∪ B) = 3/6 + 3/6 − 2/6 = 4/6. P(A|B) = 2/3, which differs from P(A) = 1/2. For a survey where 12 of the 20 Python learners also use Excel, P(Excel|Python) is 12/20; reversing the condition would use the Excel learner count in the denominator."],
["At least one and repeated trials","For two independent fair coin tosses, P(at least one head) = 1 − P(two tails) = 1 − (1/2)² = 3/4. Use a tree when conditional probabilities differ by branch. Sampling without replacement generally changes probabilities between draws, because the pool shrinks."]
],
quiz:["If a fair die result is greater than 3, what is the conditional probability it is even?","2/3","1/2","1/3","5/6","The restricted sample space is {4, 5, 6}, of which two values are even."],
recall:["What separates mutually exclusive from independent?","Mutually exclusive events cannot both occur. Independence means learning one occurred does not change the probability of the other."]
},
{
title:"22. Random numbers, simulations and density",
sections:[
["Unit V · Turn a chance model into a simulation","A random variable maps each outcome to a number. A discrete variable has countable outcomes, such as the number of heads in ten tosses. A continuous model can assign values anywhere in an interval, such as an idealized waiting time. A pseudorandom generator produces an algorithmic sequence whose useful statistical behavior can approximate random sampling. A fixed seed makes a simulation repeatable. Picking a new seed changes the simulation run, while the modeled probabilities are unchanged."],
["Worked example · Estimate by repetition","Simulate two fair tosses in each of N trials, record a success when at least one toss is a head, and divide successes by N. For instance, 752 successes among 1000 trials give an estimate 0.752. The theoretical probability is 0.75. An estimate is not guaranteed to get closer on every increase in trial count, but variation typically decreases as the number of independent trials grows. Run multiple repetitions or compare against a known answer to check implementation."],
["PMFs and PDFs","A discrete probability mass function assigns probabilities to individual values and the masses sum to one. A probability density function for a continuous variable has total area one and is never negative. Probabilities are areas: P(a ≤ X ≤ b) is the area under the density from a to b. A density's height can exceed 1 as long as the total area is one. An exact point of a continuous distribution has probability zero. A cumulative distribution function gives F(x) = P(X ≤ x) and is valid for continuous and discrete distributions."],
["Worked density","For a uniform distribution on [0, 0.5], density is 2 in the interval because 2 × 0.5 = 1. P(0.10 ≤ X ≤ 0.30) is 2 × (0.30 − 0.10) = 0.40. The density height is not a probability."]
],
quiz:["For a uniform distribution on [0, 0.5], what is P(0.10 ≤ X ≤ 0.30)?","0.40","0.20","2","0.30","The density is 2, so the rectangle spanning width 0.20 has area 0.40."],
recall:["What does a probability density value tell you?","It is a height. Area across an interval gives probability."]
},
{
title:"23. Normal distributions and standard scores",
sections:[
["Unit V · Parameters of the normal curve","The normal distribution is a continuous, symmetric bell-shaped model. Its mean μ fixes the centre and its standard deviation σ > 0 sets the spread. Mean, median and mode coincide in the ideal normal model. Many measured outcomes are approximately normal near their center, but bounded, skewed or mixed populations may differ, especially in the tails. Use a histogram with sensible bins or a normal quantile plot alongside context before treating a normal approximation as adequate."],
["Standardize using z = (x − μ)/σ","The z-score measures how many standard deviations a value is above or below the mean. If exam scores approximately follow a normal distribution with μ = 60 and σ = 10, then 75 corresponds to z = 1.5, and 45 corresponds to z = −1.5. These points have symmetric tail probabilities in that ideal model. A standard normal CDF Φ(z) gives area to the left of z, so an upper tail uses 1 − Φ(z). For a between probability subtract two CDF values."],
["Worked example · Rule of thumb","Under a normal model, about 68% of observations lie within one standard deviation, about 95% within two, and about 99.7% within three. Thus approximately 95% of the μ = 60, σ = 10 values lie from 40 to 80. A class distribution with a hard upper limit at 100 cannot be exactly normal; if the model assigns appreciable probability to impossible scores, reconsider the model. For an exact model probability, use the normal CDF instead of substituting the empirical percentages in unrelated intervals."],
["Communicate relative standing","A positive z-score does not necessarily mean a favorable outcome if the variable measures waiting time or error. State the reference population and the variable's direction of desirability when interpreting standardized comparisons."]
],
quiz:["For a normal model with mean 60 and standard deviation 10, what is the z-score for 75?","1.5","7.5","0.15","−1.5","Subtract the mean and divide by the standard deviation: (75 − 60)/10."],
recall:["How do you get a standard normal upper-tail probability from its CDF?","Use 1 − Φ(z)."]
},
{
title:"24. Central limit theorem and standard error",
sections:[
["Unit V · Sampling distribution of a mean","The sampling distribution of the mean describes the distribution of x-bar over repeated samples of the same size from the same population. For independent identically distributed observations with finite mean μ and finite positive variance σ², the sample mean has mean μ and standard deviation σ/√n. The central limit theorem says the standardized sample mean approaches a standard normal distribution as n grows. The raw population itself need not be normal. The theorem concerns the sampling distribution and is separate from the law of large numbers, which concerns concentration of averages around μ."],
["Worked example · Variation of averages","Suppose individual delivery times have mean 40 min and standard deviation 12 min, and deliveries are approximately independent. For n = 36, the standard error is 12/6 = 2 min, while individual spread is still 12 min. If the normal approximation is reasonable, P(x-bar > 44) ≈ P(Z > (44 − 40)/2) = P(Z > 2), about 0.023. The result describes a sample average over 36 deliveries and differs from the chance that one delivery exceeds 44 minutes."],
["What sample size is enough?","The required sample size depends on population shape and the accuracy needed. Strong skew, heavy tails and dependence can make a simple normal approximation poor. A normal population gives an exactly normal sample mean under independence. For sampling a large fraction of a finite population without replacement, independence is not literal and a finite-population correction can be relevant. Use context, plots or a simulation to assess the approximation."],
["Simulate to build intuition","Draw many independent groups of size 5 and then size 50 from a visibly skewed distribution. Compute and plot each group mean. As group size increases the means usually form a narrower and more symmetric cloud. Label whether the plot describes individual outcomes or means."]
],
quiz:["What is the standard error when population standard deviation is 12 and independent sample size is 36?","2","12","1/3","6","Use σ/√n = 12/6 = 2."],
recall:["What becomes approximately normal under the central limit theorem?","The standardized sampling distribution of the sample mean under suitable conditions, rather than the individual observations."]
}
];
