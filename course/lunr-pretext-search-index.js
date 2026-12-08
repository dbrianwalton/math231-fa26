var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "syllabus",
  "level": "1",
  "url": "syllabus.html",
  "type": "Section",
  "number": "",
  "title": "Syllabus",
  "body": " Syllabus        Course Information  This is the syllabus for course name (MATH xxx, section xxx) for [term] 20xx. It is a [n] credit course.    Instructor  Prof. Lastname, Office Location, prof.lastname@example.edu .    Student Hours  TBD    Class meets  course times and location.    Course Description  course description from catalog    Prerequisite  list of prerequisites    Textbook and course materials   textbook name by textbook author.       Course Overview        Assessments and Grades     "
},
{
  "id": "sec-course-info-2",
  "level": "2",
  "url": "syllabus.html#sec-course-info-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "course name (MATH xxx, section xxx) "
},
{
  "id": "notes-week-01",
  "level": "1",
  "url": "notes-week-01.html",
  "type": "Section",
  "number": "",
  "title": "Week 1 and Week 2",
  "body": " Week 1 and Week 2   The first two weeks of class focus on some prerequisite understanding necessary for our later conversations about functions and their analysis.    P1 Linear Modeling   P1  I can calculate a slope as a rate of change and use it with the point-slope equation of a line to model a linear relation between two variables.   What do I need to understand?    Conceptual : A slope is a proportionality constant relating the change in a dependent variable with respect to the change in an independent variable, usually written , where represents the slope, represents the increment of change in the independent variable , and represents the increment of change in the dependent variable .  The variables and represent abstract placeholders for more physically relevant variables. you will need to be able to use other variables.     Computational : Calculate the slope between two points, and as      Modeling : Although you likely currently feel most comfortable with the slope-intercept equation of a line , I am asking you to begin thinking in terms of the point-slope equation of a line given by where represents the known slope and represents a known point on the line.  This model of a line physically thinks through the process as follows. We know when , the value of starts at (because it is on the line). As changes to any other value, the value of  also changes, and the slope gives the proportional amount of change:   It is this idea that generalizes later in calculus to the idea of a definite integral measuring the change when the rate of change or slope is not constant: . You are not expected to understand this bit yet -- it is a preview to the future.       When a company sets the price of its product at $ , it is able to sell items per day. When it changes the price to $ , it is able to sell items per day. Create a linear model using the point-slope equation for the number of items sold per day as a function of the company's price .   =               S0 \/ 2       p0+delta_p    S0-delta_S    S0 - (delta_S \/ delta_p)*(p - p0)              P2 Intervals and Set Operations   P2  I can translate a graphical representation of a set of numbers back and forth to interval notation and compute unions and intersections of multiple such sets.   What do I need to understand?   A collection of real numbers is a set . Simple sets with a finite number of values can be expressed using curly braces listing the numbers separated by commas, such as , which is a set including the values of -3, 2, and 5.    We often deal with sets formed by intervals , which are sets that include all of the values between two endpoints, and possibly the endpoints as well.  A single interval , where and represent any real numbers with (or possibly or ), describes the set of values between  and . It corresponds to the set of values such that , which in set constructor notation is . This type of interval where the endpoints are not included is called an open interval .  In order to describe an interval where the endpoint is included, we change the round parenthesis into a square bracket on the endpoint that is included. When both endpoints are included, the interval is called a closed interval .    The graphical representation of an interval is created by drawing a line segment between the endpoints, and marking the endpoints themselves with either open circles (if not included ) or closed circles (if included ). If the interval extends to infinity, instead of putting a circle on that end, we put an arrow to indicate it continues indefinitely.    When a set includes values coming from multiple disconnected or disjoint intervals, we describe the set as a union of the component intervals. A single isolated number can also be included as a set .  Suppose my set has component intervals or isolated values that can be described individually as , , , etc. Then we would write Using the union operation creates a single set from many component pieces.    Given two sets and , the union is a new set that consists of all values in at least one of the two sets (could be in just one or both).  Given two sets and , the intersection is a new set that consists of all values in both the two sets (must be in both). This is the values in the overlap   After you identify the values in a set, you then identify the new component intervals and possible isolated values to rewrite the set using interval notation.        Suppose that is the set illustrated on the number line below.   A number line from negative four to three. The interval from negative three to negative one is shaded, with a closed (filled) circle at negative three and an open circle at negative one. The interval from one to two is shaded, with open circles at both one and two.    The set is defined by .  Find and , write them using interval notation, and illustrate them on a number line.      P3 Formula Structure, Inverses and Isolation   P3  I can identify the sequence of algebraic actions in a formula and apply inverse operations to solve an equation by isolating the variable.   This statement of the learning objective is a simplification of the learning objective stated in the original syllabus. The original included too many different skills at once to assess in a single task.  What do I need to understand?   A formula or expression involving a variable specifies a series of actions that occur in a precise order.    Parentheses group terms to force a particular order.    The order of operations is a constructed convention so that a community knows the implicit order without requiring all parentheses.    An equation where the variable appears in only one location (or that can be rewritten this way) can be solved by isolation by applying inverse operations to both sides of the equation based on the last operation for the expression with the variable.    Applying the operation to both sides is essential to retain equivalent equations.    The inverse operations are applied in exactly the reverse order as the original operations of the initial expression.    Division should really be thought of as multiplication by a reciprocal.    The reciprocal operation is its own inverse operation.       Solve the equation below using the method of isolation.  =                     a\/(b*x+c)+d    d+k    (a-c*k)\/(b*k)             "
},
{
  "id": "notes-week-01-3-3",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-3-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "slope proportionality constant point-slope definite integral "
},
{
  "id": "P1_Linear_Modeling",
  "level": "2",
  "url": "notes-week-01.html#P1_Linear_Modeling",
  "type": "Checkpoint",
  "number": "1",
  "title": "",
  "body": "  When a company sets the price of its product at $ , it is able to sell items per day. When it changes the price to $ , it is able to sell items per day. Create a linear model using the point-slope equation for the number of items sold per day as a function of the company's price .   =               S0 \/ 2       p0+delta_p    S0-delta_S    S0 - (delta_S \/ delta_p)*(p - p0)           "
},
{
  "id": "notes-week-01-4-3",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-4-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "set intervals open interval closed interval graphical representation line segment disjoint union union intersection "
},
{
  "id": "P2-set-operations",
  "level": "2",
  "url": "notes-week-01.html#P2-set-operations",
  "type": "Checkpoint",
  "number": "2",
  "title": "",
  "body": "  Suppose that is the set illustrated on the number line below.   A number line from negative four to three. The interval from negative three to negative one is shaded, with a closed (filled) circle at negative three and an open circle at negative one. The interval from one to two is shaded, with open circles at both one and two.    The set is defined by .  Find and , write them using interval notation, and illustrate them on a number line.   "
},
{
  "id": "notes-week-01-5-4",
  "level": "2",
  "url": "notes-week-01.html#notes-week-01-5-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "order of operations solved by isolation inverse operations "
},
{
  "id": "P3-solve-by-isolation",
  "level": "2",
  "url": "notes-week-01.html#P3-solve-by-isolation",
  "type": "Checkpoint",
  "number": "3",
  "title": "",
  "body": "  Solve the equation below using the method of isolation.  =                     a\/(b*x+c)+d    d+k    (a-c*k)\/(b*k)           "
},
{
  "id": "notes-week-02",
  "level": "1",
  "url": "notes-week-02.html",
  "type": "Section",
  "number": "",
  "title": "Week 3 and Week 4",
  "body": " Week 3 and Week 4   Week 3 focused on sign analysis so that we could be able to address questions involving inequalities using factored polynomials and rational expressions. We then introduced function notation.    P4 Linear Modeling   P4  I can solve an inequality involving a factored polynomial or rational function by creating and interpreting a sign analysis chart.   What do I need to understand?   To perform sign analysis, we need to start with a completely factored formula and be able to identify the root of each factor as well as the multiplicity (power) of the factor.    Roots from the numerator (top) are the zeroes of the expression. They will be included if the inequality includes equal to zero .    Roots from the denominator (bottom) are the discontinuities of the expression. They will be not ever be included because the formula isn't even defined. For a simplified factorization (any common factors canceled), they correspond to vertical asymptotes .    For each resulting interval, we need to find out the sign that corresponds to the values the formula creates based on the input values from that interval. You can choose any x-value in the interval and calculate the sign of the formula.    Once you have one interval's sign determined, you can find the rest by deciding at each zero or discontinuity whether the sign will change using multiplicity. An even multiplicity (even powers) do not change sign; an odd multiplicity (odd powers) do change sign.    An inequality less than zero corresponds to negative values. An inequality greater than zero corresponds to positive values.       Solve the inequality for the rational expression by creating and interpreting a sign analysis summary.   Note that you will need to finish factoring the numerator.      F1 Function Notation   F1  I can calculate expressions involving function notation where functions are represented using tables, graphs, or piecewise formulas.   What do I need to understand?   A function is a rule or relation between an input and output variable such that knowing the input value, there is a single corresponding output value. The name of a function, like , is written with a value in parentheses after the name to identify the value of the input. So means the output value of a function with name based on the input value . It is read, of .    When a function is represented as a graph, find the input on the axis. Look to see if that -value has a point. That point might be represented by a curve passing through the -value or it could be a filled in point where the function breaks. Never use the -value for an open point for a function value. (We will later recognize such points can represent a limit value.)    When a function is represented as a table, be sure to look in the row or column for the input or independent variable for the value inside the parentheses (input). Then the value comes from the output or dependent variable row or column.    When a function represented by an equation with a formula, the independent variable is playing the role of a placeholder for the input. Every instance of that variable is going to be replaced by the input inside parentheses.  It is NOT multiplication.    A piecewise function provides different formulas for different intervals, usually represented by inequalities. First, the independent variable or input to the function is used to determine which interval should be used. Then the formula associated with that interval is used.       Suppose is defined piecewise by and is defined by a table of values and is defined by a graph.   Table giving values of     -4  -2  0  2  3  5     2  5  -1  4  0  -3      The graph of   A piecewise graph with three pieces, labeled h(x) in the upper left. A rising line segment runs from a closed point at (-4,-2) up to an open point at (-1,1). An upward-curving parabola arc runs from a closed point at (-1,2) to a closed point at (2,-1), with an open point (a hole) at (1,-2) where the curve is interrupted. A falling line segment runs from an open point at (2,3) down to a closed point at (4,1).     Calculate each of the following values:                  F2 Function Domain   F2  I can determine the domain using interval notation for an algebraic function involving division and square roots by identifying and solving appropriate inequalities.   What do I need to understand?   The domain is the set of input values for which a function is defined    When a function involves division (has a quotient), the domain requires the formula in the denominator is not equal to zero .    When a function involves a square root (or any even root), the domain requires that the input expression (under the square root) is greater than or equal to zero .    Write and solve the inequalities for all constraints. They all must be satisfied (intersection).       Find the domain of the function     The function involves division , so we require . This can factor . So the denominator would equal zero for and . The domain requires and .  The function also involves a square root with the formula as the input. We require , which we solve by factoring The sign chart for this has zeros at and with signs . The square root will be defined wherever its input is positive (the intervals) or zero (the roots).  The domain for the square root portion is . The also requires that and . The value 2 is already excluded due to the square root. So we only need to remove to create the overall domain.      "
},
{
  "id": "notes-week-02-3-3",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-3-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "zeroes discontinuities vertical asymptotes sign even odd negative positive "
},
{
  "id": "P4-solve-inequality",
  "level": "2",
  "url": "notes-week-02.html#P4-solve-inequality",
  "type": "Checkpoint",
  "number": "4",
  "title": "",
  "body": "  Solve the inequality for the rational expression by creating and interpreting a sign analysis summary.   Note that you will need to finish factoring the numerator.   "
},
{
  "id": "notes-week-02-4-3",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-4-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "piecewise function "
},
{
  "id": "F1-function-notation",
  "level": "2",
  "url": "notes-week-02.html#F1-function-notation",
  "type": "Checkpoint",
  "number": "5",
  "title": "",
  "body": "  Suppose is defined piecewise by and is defined by a table of values and is defined by a graph.   Table giving values of     -4  -2  0  2  3  5     2  5  -1  4  0  -3      The graph of   A piecewise graph with three pieces, labeled h(x) in the upper left. A rising line segment runs from a closed point at (-4,-2) up to an open point at (-1,1). An upward-curving parabola arc runs from a closed point at (-1,2) to a closed point at (2,-1), with an open point (a hole) at (1,-2) where the curve is interrupted. A falling line segment runs from an open point at (2,3) down to a closed point at (4,1).     Calculate each of the following values:               "
},
{
  "id": "notes-week-02-5-4",
  "level": "2",
  "url": "notes-week-02.html#notes-week-02-5-4",
  "type": "Checkpoint",
  "number": "8",
  "title": "",
  "body": "  Find the domain of the function     The function involves division , so we require . This can factor . So the denominator would equal zero for and . The domain requires and .  The function also involves a square root with the formula as the input. We require , which we solve by factoring The sign chart for this has zeros at and with signs . The square root will be defined wherever its input is positive (the intervals) or zero (the roots).  The domain for the square root portion is . The also requires that and . The value 2 is already excluded due to the square root. So we only need to remove to create the overall domain.    "
},
{
  "id": "notes-week-03",
  "level": "1",
  "url": "notes-week-03.html",
  "type": "Section",
  "number": "",
  "title": "Week 5 and Week 6",
  "body": " Week 5 and Week 6   Week 5 started by looking at how functions are constructed, using arithmetic and composition.    F3 Function Deconstruction   F3  I can deconstruct a function by recognizing the last operation as a sum, difference, product, quotient, or composition of other expressions.   What do I need to understand?    Deconstruct the function . That is, express as a sum, product, quotient, or composition of two functions, and .  Repeat the process for each of and as constructed from functions .    The last operation in the formula for the function is division , is a quotient . The operands are the functions involved in division: and .  We repeat the process for . Because of the minus sign, it looks like subtraction. We could do that but subtraction can be more complicated than thinking of it as addition. For example, we might say is a sum of operands and . If we did use subtraction, the negative sign would have to distribute, so we would have to say is a difference of and .  We also repeat the process for . The last operation is the power acting on a formula. We say is a composition of the functions (the outer function is the power) and (the inner function).      F4 Function Inverses   F4  I can use inverse functions to solve equations involving an abstract function.   What do I need to understand?    Use the fact that unspecified functions and are inverses and the equation to solve for as a function of involving the functions and\/or .    We use the method of isolation earlier. When we reach a stage where the last operation on the side of the equation with is the function operation, we apply the inverse function on both sides and the inverse function.       F5 Describing Functions   F5  I can use the vocabulary of calculus to describe functions and sketch graphs of functions based on those descriptions.  Key vocabulary phrases:  is increasing on an interval .  is decreasing on an interval .  is concave up on an interval .  is concave down on an interval .  has a local maximum at a point .  has a local minimum at a point .  has an inflection point at a point .     What do I need to understand?    The following number lines indicate intervals on which has particular behaviors, with one number line shows where it is increasing or decreasing and the other number line shows where it is concave up or concave down.   Two number lines. The first has break points at -2 and 2: decreasing to the left of -2, increasing from -2 to 2, and decreasing to the right of 2. The second has break points at -4, 0, and 4: concave down to the left of -4, concave up from -4 to 0, concave down from 0 to 4, and concave up to the right of 4.    Sketch a graph that accurately and clearly illustrates the behavior. Indicate on the graph points (including values) where has local extreme values and inflection points.    We work from left to right to identify every interval shape.   The first change on either number line occurs at , so our first interval is . The function is decreasing and concave down on , which matches the shape on the top right quadrant of a circle. Just to the right of , the graph changes to concave up so has an inflection point at .    The second change on either number line occurs at , so the next interval is . The function is decreasing and concave up on , which matches the shape on the bottom left quadrant of a circle. Just to the right of , the graph changes to increasing. Because changes from decreasing to increasing, has a local minimum at .    The next change occurs at . is increasing and concave up on , which matches the shape in the bottom right quadrant of a circle. To the right of the function changes being to concave down. This means has another inflection point at .    The next change is at . is increasing and concave down on , which matches the shape in the top left quadrant of a circle. To the right of the function changes to decreasing. This means has a local maximum at .    The last change is at . is decreasing and concave down on , and to the right of the function changes to being concave up. This means has a third inflection point at .   We can draw a graph by joining the different shapes at the points where shape was identified as changing.    A smooth graph over a labeled x-axis with no y-axis and no y-values. For x less than -4 the curve decreases and is concave down. At x = -4 the concavity changes to concave up, and the curve keeps decreasing to a local minimum at x = -2. It then increases, with an inflection point at x = 0 where the concavity changes to concave down, up to a local maximum at x = 2. After that it decreases, with an inflection point at x = 4 where the concavity changes to concave up, and it continues decreasing. The three inflection points are at different heights. Points are marked at x = -4, -2, 0, 2, and 4.         "
},
{
  "id": "notes-week-03-3-4",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-3-4",
  "type": "Checkpoint",
  "number": "9",
  "title": "",
  "body": "  Deconstruct the function . That is, express as a sum, product, quotient, or composition of two functions, and .  Repeat the process for each of and as constructed from functions .    The last operation in the formula for the function is division , is a quotient . The operands are the functions involved in division: and .  We repeat the process for . Because of the minus sign, it looks like subtraction. We could do that but subtraction can be more complicated than thinking of it as addition. For example, we might say is a sum of operands and . If we did use subtraction, the negative sign would have to distribute, so we would have to say is a difference of and .  We also repeat the process for . The last operation is the power acting on a formula. We say is a composition of the functions (the outer function is the power) and (the inner function).   "
},
{
  "id": "notes-week-03-4-4",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-4-4",
  "type": "Checkpoint",
  "number": "10",
  "title": "",
  "body": "  Use the fact that unspecified functions and are inverses and the equation to solve for as a function of involving the functions and\/or .    We use the method of isolation earlier. When we reach a stage where the last operation on the side of the equation with is the function operation, we apply the inverse function on both sides and the inverse function.    "
},
{
  "id": "assemblage-F5-3",
  "level": "2",
  "url": "notes-week-03.html#assemblage-F5-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "increasing on an interval decreasing on an interval concave up on an interval concave down on an interval local maximum at a point local minimum at a point inflection point at a point "
},
{
  "id": "notes-week-03-5-4",
  "level": "2",
  "url": "notes-week-03.html#notes-week-03-5-4",
  "type": "Checkpoint",
  "number": "11",
  "title": "",
  "body": "  The following number lines indicate intervals on which has particular behaviors, with one number line shows where it is increasing or decreasing and the other number line shows where it is concave up or concave down.   Two number lines. The first has break points at -2 and 2: decreasing to the left of -2, increasing from -2 to 2, and decreasing to the right of 2. The second has break points at -4, 0, and 4: concave down to the left of -4, concave up from -4 to 0, concave down from 0 to 4, and concave up to the right of 4.    Sketch a graph that accurately and clearly illustrates the behavior. Indicate on the graph points (including values) where has local extreme values and inflection points.    We work from left to right to identify every interval shape.   The first change on either number line occurs at , so our first interval is . The function is decreasing and concave down on , which matches the shape on the top right quadrant of a circle. Just to the right of , the graph changes to concave up so has an inflection point at .    The second change on either number line occurs at , so the next interval is . The function is decreasing and concave up on , which matches the shape on the bottom left quadrant of a circle. Just to the right of , the graph changes to increasing. Because changes from decreasing to increasing, has a local minimum at .    The next change occurs at . is increasing and concave up on , which matches the shape in the bottom right quadrant of a circle. To the right of the function changes being to concave down. This means has another inflection point at .    The next change is at . is increasing and concave down on , which matches the shape in the top left quadrant of a circle. To the right of the function changes to decreasing. This means has a local maximum at .    The last change is at . is decreasing and concave down on , and to the right of the function changes to being concave up. This means has a third inflection point at .   We can draw a graph by joining the different shapes at the points where shape was identified as changing.    A smooth graph over a labeled x-axis with no y-axis and no y-values. For x less than -4 the curve decreases and is concave down. At x = -4 the concavity changes to concave up, and the curve keeps decreasing to a local minimum at x = -2. It then increases, with an inflection point at x = 0 where the concavity changes to concave down, up to a local maximum at x = 2. After that it decreases, with an inflection point at x = 4 where the concavity changes to concave up, and it continues decreasing. The three inflection points are at different heights. Points are marked at x = -4, -2, 0, 2, and 4.       "
},
{
  "id": "notes-week-08-09",
  "level": "1",
  "url": "notes-week-08-09.html",
  "type": "Section",
  "number": "",
  "title": "Week 8 and Week 9",
  "body": " Week 8 and Week 9   These weeks developed limits as a tool for describing how a function behaves near a point and far out along the -axis. We used one-sided limits to study piecewise functions and continuity, algebra to evaluate limits of rational functions at holes and vertical asymptotes, and infinite arithmetic to find limits at infinity.    L1 Piecewise Limits and Continuity   L1  I can evaluate one-sided and two-sided limits of piecewise functions and interpret the results for continuity.   What do I need to understand?   The function value comes from the rule whose condition includes . A limit as does not use the function value. It describes the -value the function approaches from nearby inputs.    To find a left-limit  , use the rule on the interval immediately to the left of . To find a right-limit  , use the rule on the interval immediately to the right of . When that rule is a polynomial, the one-sided limit is found by evaluating the rule at , even if is not part of that rule's interval.    The two-sided limit exists only when the left-limit and the right-limit both exist and are equal. If they are different, the two-sided limit does not exist.     is continuous at requires three things: the function value exists, the two-sided limit exists, and the two are equal. If any of these fails, there is a discontinuity , and your explanation should name which condition failed.       Suppose is defined piecewise by .  At each of the boundary points and :  Evaluate the left-limit.  Evaluate the right-limit.  Evaluate the two-sided limit, if it exists.  Decide whether is continuous at the point, and explain why or why not.        L2 Limits of Rational Functions   L2  I can evaluate limits of algebraic functions involving division at holes and vertical asymptotes.   What do I need to understand?   Start by trying to evaluate the formula at . If the result is a number, that number is the limit (the formula is continuous at ). If the result is , we learn nothing yet, and we must find a simpler formula that gives the same outputs near .    To find the simpler formula, factor the numerator and denominator completely and cancel the common factors. The limit at the hole is found by evaluating the simplified formula at , written with the evaluation bar as .    If the result is a nonzero number divided by zero, the formula has a vertical asymptote at . The limit is not a number, so we must look at each side separately.    For a one-sided limit at a vertical asymptote, the answer is or . To decide which, determine the sign of the numerator and the sign of the denominator for just to the left or just to the right of . The denominator approaches zero, so the quotient grows without bound with the sign you found. Your reasoning must be shown.    Infinite limits are always written with an explicit sign. The two-sided limit is infinite only when both one-sided limits are infinite with the same sign. Otherwise, the two-sided limit does not exist.       Consider the function .  Evaluate each of the limits. At vertical asymptotes, you must provide reasoning and one-sided limits.          L3 Limits at Infinity   L3  I can evaluate limits at infinity and interpret it as the end behavior of the function.   What do I need to understand?    and describe the end behavior of the function on the right and left ends of the graph. They are separate questions and may have different answers.    Since is not a number, we use infinite arithmetic instead of evaluating. Some combinations, like , are indeterminate , so we must rewrite the formula before using infinite values.    For a ratio of polynomials, identify the dominant power of in the numerator and in the denominator. Factor out the dominant power from each, cancel the powers of that match, and use the fact that terms like approach zero.    When the dominant power in the numerator is higher than in the denominator, what remains is a positive power of times a constant. The limit is or , and there is no horizontal asymptote. Be careful with signs: the sign of the constant matters, and so does whether the remaining power of is positive or negative when .    Interpret the result in words. For example, as gets large and positive, the function values decrease without bound .       Consider the function .  Evaluate each limit and interpret the result by writing a sentence describing the end behavior it represents.         "
},
{
  "id": "notes-week-08-09-3-3",
  "level": "2",
  "url": "notes-week-08-09.html#notes-week-08-09-3-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "left-limit right-limit continuous discontinuity "
},
{
  "id": "L1-piecewise-limits",
  "level": "2",
  "url": "notes-week-08-09.html#L1-piecewise-limits",
  "type": "Checkpoint",
  "number": "13",
  "title": "",
  "body": "  Suppose is defined piecewise by .  At each of the boundary points and :  Evaluate the left-limit.  Evaluate the right-limit.  Evaluate the two-sided limit, if it exists.  Decide whether is continuous at the point, and explain why or why not.     "
},
{
  "id": "notes-week-08-09-4-3",
  "level": "2",
  "url": "notes-week-08-09.html#notes-week-08-09-4-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "hole vertical asymptote "
},
{
  "id": "L2-rational-limits",
  "level": "2",
  "url": "notes-week-08-09.html#L2-rational-limits",
  "type": "Checkpoint",
  "number": "14",
  "title": "",
  "body": "  Consider the function .  Evaluate each of the limits. At vertical asymptotes, you must provide reasoning and one-sided limits.       "
},
{
  "id": "notes-week-08-09-5-3",
  "level": "2",
  "url": "notes-week-08-09.html#notes-week-08-09-5-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "end behavior infinite arithmetic indeterminate dominant power "
},
{
  "id": "L3-limits-at-infinity",
  "level": "2",
  "url": "notes-week-08-09.html#L3-limits-at-infinity",
  "type": "Checkpoint",
  "number": "15",
  "title": "",
  "body": "  Consider the function .  Evaluate each limit and interpret the result by writing a sentence describing the end behavior it represents.       "
},
{
  "id": "notes-week-10-11",
  "level": "1",
  "url": "notes-week-10-11.html",
  "type": "Section",
  "number": "",
  "title": "Week 10 and Week 11",
  "body": " Week 10 and Week 11   These weeks made the idea of a limit precise and then put it to work. We stated the definition of a limit in terms of an error tolerance for the output and a precision for the input, and we used particular values of to see when the definition is satisfied. From the definition we built limit rules and used them to justify limits of formulas, one step at a time. We then used tangent lines to define the derivative function and learned to sketch the graph of the derivative from the graph of the original function.    L4 Illustrating the Limit Definition   L4  I can illustrate the definition of a limit as being satisfied or not satisfied using particular values for epsilon.   What do I need to understand?    means that for every there exists some so that whenever . The value is an acceptable tolerance of error for the output, and is how close the input must be to to guarantee that tolerance. Both are distances, so in a context they carry the units of the output and the input.    The inequality means , a horizontal strip around the line . Solving this inequality for gives the set of inputs whose outputs are acceptable.    For a particular , the definition is satisfied when the set of acceptable inputs contains an interval around , with the point itself allowed to be left out. Then is the smaller of the two distances from to the endpoints of that interval, and any smaller positive number also works.    For a particular , the definition is not satisfied when the set of acceptable inputs does not reach all the way around . For example, may lie outside the set, or on its edge. Then no positive works, and the limit statement is false.    One value of that fails is enough to show a limit statement is false. One value of that works is not enough to show it is true, since the definition requires a working for every  .      L4   A circuit is powered by a 12 volt battery connected across a resistor of ohms. The current in amperes is . With ohms the current is exactly 3 amperes. The device needs the current to be within amperes of 3 amperes. How much can the resistance vary from 4 ohms? Explain how this relates to the definition of a limit.    The current must satisfy , so .  We need with . Taking reciprocals reverses the inequalities, and multiplying by 12 gives , which is . Alternatively, we find the endpoints by solving and and use those points as the endpoints of the interval.  The lower endpoint is below 4 ohms and the upper endpoint is above 4 ohms. The symmetric neighborhood fits inside the acceptable interval when , so is the largest value that works, and any smaller positive value also works.  The situation illustrates for the tolerance . If , then . Here is the tolerance on the output current in amperes and is the precision on the input resistance in ohms. The definition of the limit makes the stronger promise that a working exists for every tolerance , not just .      L5 Justifying Limits with Limit Rules   L5  I can apply limit rules according to rules of deductive reasoning to justify the value of a limit based on formulas.   What do I need to understand?   A justification is a sequence of true limit statements, each followed by the reason it is true. The reason is either a named rule (an elementary limit or a limit of a combination) or given .    Deconstruct the formula to plan the justification: find the last operation, then repeat for each piece until every piece is a constant, the identity function, or a linear function. Write the justification in the opposite order, starting from those elementary pieces and building up to the full formula.    Each combination rule requires that the limits of its parts are already known. In each step, name the earlier step numbers that you are combining. Powers of are justified by repeated use of the product rule.    The quotient rule and the reciprocal rule require that the limit of the denominator is not zero . Write down the limit of the denominator and note that it is nonzero before using the rule. If it is zero, the rule cannot be used and a different method, such as factoring and cancelling, is needed.    A given limit such as is a place to start, with the reason given . It does not say that , and may not even exist. We may also be given a limit of some combination, such as , which cannot be separated since division by would have denominator 0.      L5   Suppose is a function for which . Find and justify the limit using limit rules involving either elementary limits or combinations of limits that have already been demonstrated.    The last operation is a quotient. The numerator is a constant multiple of the product , whose limit is given, so we treat that product as a single piece and do not need to know by itself. The denominator is built from , , and a constant.   (given).  (constant multiple rule with Step 1).  (limit of the identity function).  (product rule with Step 3 used for both factors).  (limit of a linear function3).  (sum rule with Steps 4 and 5).    (quotient rule with Steps 2 and 6, which applies because the limit of the denominator, , is not zero).        D3 Sketching the Derivative Graph   D3  I can create (sketch) a graph of a derivative function based on the original function's graph.   What do I need to understand?   The output is the slope of the tangent line to the graph of at . The graph of reports slopes, not heights, so it does not look like a copy of the graph of .    Where has a horizontal tangent line, such as a local maximum or local minimum, . Mark these -values first as the places where the graph of meets the -axis.    Where is increasing, the slopes are positive, so the graph of is above the -axis. Where is decreasing, the slopes are negative, so the graph of is below the -axis.    The steeper the graph of , the farther the graph of is from the -axis. Between two horizontal tangents, the graph of is steepest near an inflection point, so that is where reaches a local maximum or local minimum.    Build the sketch in order: mark the zeros, decide the sign on each interval, locate the steepest points, and then connect everything with a smooth curve. Estimates of slopes are fine, but the zeros, signs, and the places where is largest or smallest must be correct.      D3   The graph of is shown for . Each grid square is 1 unit wide and 1 unit tall.   An M-shaped graph for x from -3 to 4 on a grid. It rises from about (-3, -0.8) to a local maximum at (-2, 2), falls to a local minimum at (0, 0), rises to a higher local maximum at (3, 5.9), and then falls to (4, 2).    Sketch the graph of on the axes below. Mark the -values where and your graph should show clearly where is increasing and decreasing, with reasonable estimates for actual values at extremes.   Blank axes on a grid for x from -3 to 4 and for slope values from -10 to 8. The horizontal scale matches the graph of f(x).      The graph of has horizontal tangent lines at , , and , so at those three -values.  The graph of is increasing on and , so is positive there. It is decreasing on and , so is negative there. The graph of therefore crosses the -axis at each of the three -values, and it has the shape of a cubic with a negative leading coefficient.  The graph of is steepest between the horizontal tangent lines near its inflection points, at about and . On the graph is falling, so has a local minimum near with a slope of about . On the graph is rising, so has a local maximum near with a slope of about . The graph of is rising fairly steeply at and falling steeply at , so is about at and at .   A graph for x from -3 to 4 that crosses the x-axis at x = -2, 0, and 3. It is positive and falling for x less than -2, then negative between -2 and 0 with a local minimum near (-1.1, -1.5), then positive between 0 and 3 with a local maximum near (1.8, 3), and then negative and falling for x greater than 3.       "
},
{
  "id": "L4-checkpoint",
  "level": "2",
  "url": "notes-week-10-11.html#L4-checkpoint",
  "type": "Checkpoint",
  "number": "16",
  "title": "L4.",
  "body": " L4   A circuit is powered by a 12 volt battery connected across a resistor of ohms. The current in amperes is . With ohms the current is exactly 3 amperes. The device needs the current to be within amperes of 3 amperes. How much can the resistance vary from 4 ohms? Explain how this relates to the definition of a limit.    The current must satisfy , so .  We need with . Taking reciprocals reverses the inequalities, and multiplying by 12 gives , which is . Alternatively, we find the endpoints by solving and and use those points as the endpoints of the interval.  The lower endpoint is below 4 ohms and the upper endpoint is above 4 ohms. The symmetric neighborhood fits inside the acceptable interval when , so is the largest value that works, and any smaller positive value also works.  The situation illustrates for the tolerance . If , then . Here is the tolerance on the output current in amperes and is the precision on the input resistance in ohms. The definition of the limit makes the stronger promise that a working exists for every tolerance , not just .   "
},
{
  "id": "L5-checkpoint",
  "level": "2",
  "url": "notes-week-10-11.html#L5-checkpoint",
  "type": "Checkpoint",
  "number": "17",
  "title": "L5.",
  "body": " L5   Suppose is a function for which . Find and justify the limit using limit rules involving either elementary limits or combinations of limits that have already been demonstrated.    The last operation is a quotient. The numerator is a constant multiple of the product , whose limit is given, so we treat that product as a single piece and do not need to know by itself. The denominator is built from , , and a constant.   (given).  (constant multiple rule with Step 1).  (limit of the identity function).  (product rule with Step 3 used for both factors).  (limit of a linear function3).  (sum rule with Steps 4 and 5).    (quotient rule with Steps 2 and 6, which applies because the limit of the denominator, , is not zero).     "
},
{
  "id": "D3-checkpoint",
  "level": "2",
  "url": "notes-week-10-11.html#D3-checkpoint",
  "type": "Checkpoint",
  "number": "18",
  "title": "D3.",
  "body": " D3   The graph of is shown for . Each grid square is 1 unit wide and 1 unit tall.   An M-shaped graph for x from -3 to 4 on a grid. It rises from about (-3, -0.8) to a local maximum at (-2, 2), falls to a local minimum at (0, 0), rises to a higher local maximum at (3, 5.9), and then falls to (4, 2).    Sketch the graph of on the axes below. Mark the -values where and your graph should show clearly where is increasing and decreasing, with reasonable estimates for actual values at extremes.   Blank axes on a grid for x from -3 to 4 and for slope values from -10 to 8. The horizontal scale matches the graph of f(x).      The graph of has horizontal tangent lines at , , and , so at those three -values.  The graph of is increasing on and , so is positive there. It is decreasing on and , so is negative there. The graph of therefore crosses the -axis at each of the three -values, and it has the shape of a cubic with a negative leading coefficient.  The graph of is steepest between the horizontal tangent lines near its inflection points, at about and . On the graph is falling, so has a local minimum near with a slope of about . On the graph is rising, so has a local maximum near with a slope of about . The graph of is rising fairly steeply at and falling steeply at , so is about at and at .   A graph for x from -3 to 4 that crosses the x-axis at x = -2, 0, and 3. It is positive and falling for x less than -2, then negative between -2 and 0 with a local minimum near (-1.1, -1.5), then positive between 0 and 3 with a local maximum near (1.8, 3), and then negative and falling for x greater than 3.     "
},
{
  "id": "notes-week-12-13",
  "level": "1",
  "url": "notes-week-12-13.html",
  "type": "Section",
  "number": "",
  "title": "Week 12 and Week 13",
  "body": " Week 12 and Week 13   During these weeks, we used the derivative to describe the shape of a graph and then used that shape to answer optimization questions. We used the sign of the first derivative to find where a function increases and decreases, and the sign of the second derivative to find where it is concave up and concave down. We also learned to invert the derivative process to find antiderivatives of polynomials, and we used a known function value to determine the unknown constant. Finally, we found the global extremes a function reaches on an interval.    A1 Analyzing a Function with Its Derivatives   A1  I can analyze a function using the derivative to determine its intervals of monotonicity and concavity, including analysis based on the graph of the derivative.   What do I need to understand?   The values of where or is not defined are called the critical points of . They are the potential points where  might change direction.    We use sign analysis of , with the critical points of as the dividing points, to find the intervals on which is increasing or decreasing. Where , the function is increasing. Where , the function is decreasing.    The correct phrase is is increasing on the interval or is decreasing on the interval . Increasing and decreasing are based on comparing any two -values chosen from the specified set, so they describe an interval and not an individual point.    We use sign analysis of , with the critical points of as the dividing points, to find the intervals on which is concave up or concave down.    A function is concave up when the slope itself is increasing, so when . A function is concave down when the slope is decreasing, so when .    A local maximum occurs at a point where is increasing on the left and decreasing on the right. A local minimum occurs at a point where is decreasing on the left and increasing on the right. In terms of the derivative, changes sign at the point.    An inflection point occurs at a point where the concavity changes. It is a place where changes sign, so alone is not enough.    When we are given the graph of instead of a formula, we read the same information from the graph. Where the graph of is above the -axis, is increasing, and where it is below the -axis, is decreasing. Where the graph of is rising, is concave up, and where it is falling, is concave down. The local maximums and local minimums of the graph of are the inflection points of .      A1   A function has a derivative Using information about the derivatives and , describe the intervals on which is increasing, decreasing, concave up, and concave down, and identify the -coordinates of any local extremes.    The derivative is defined everywhere, so the critical points of are the zeros of the factored form : , , and .  We test the sign of on each interval, using the factored form to keep the arithmetic simple.    Interval        Sign of        Behavior of  increasing  decreasing  increasing  decreasing    So is increasing on and on , and is decreasing on and on .  The function changes from increasing to decreasing at and at , so has a local maximum at each of those -values. The function changes from decreasing to increasing at , so has a local minimum at .  For concavity we differentiate the expanded form again: . The critical points of are the zeros of , which are and . Testing the sign of gives the following sign chart.    Interval       Sign of       Concavity of  concave down  concave up  concave down    So is concave up on and concave down on and on . The concavity changes at and at , so these are the -coordinates of the inflection points.      A2 Antiderivatives with an Initial Condition   A2  I can find an antiderivative for a polynomial with initial condition.   What do I need to understand?   The reverse power rule undoes the power rule for derivatives. For , The exponent goes up by 1, and the coefficient is divided by the new exponent. A constant term is a power with , so the antiderivative of is .    The sum rule and constant multiple rule let us work one term at a time. This works as long as the expression only involves addition and multiplication by constants. A product such as must be expanded into terms first.    An antiderivative always has an unknown constant , because functions that differ only by a constant have the same derivative. Knowing alone does not determine a single function .    To find the constant, evaluate the antiderivative formula at the given input, set the result equal to the given output value, and solve for . Then write the final formula with the value of included.    You can check an antiderivative by taking its derivative. The result should be the original , and evaluating your final formula should match the given value.      A2   Find the function such that and .    We use the reverse power rule on each term.   Now we use to find .   Therefore .      A4 Global Extreme Values on an Interval   A4  I can find the global extreme values of a function on a specified interval.   What do I need to understand?   A global maximum on an interval is the highest value that the function actually takes on that interval, and a global minimum is the lowest value it actually takes. A local extreme only has to be highest or lowest nearby, so a local maximum is not always a global maximum.    For a continuous function on a closed interval , the Extreme Value Theorem guarantees that both a global maximum and a global minimum exist. Polynomials are continuous, so this applies to every polynomial on a closed interval.    A global extreme can only occur at a critical point inside the interval or at one of the two end points. Find the critical points of by solving , and keep only the ones that lie in the interval. A critical point outside the interval is ignored.    Evaluate the original function , not , at each critical point in the interval and at both end points. The largest of these values is the global maximum and the smallest is the global minimum.    An answer has two parts: the extreme value , which is a -value, and the -value where it occurs. An extreme can occur at an end point, and the same extreme value can occur at more than one -value.      A4   Find the global maximum and the global minimum of on the interval , if they exist. For each one that exists, state the value of the extreme and the -value where it occurs.    The interval is not closed, so the Extreme Value Theorem does not guarantee that both extremes exist. We find the range of the function on the interval and then decide.  We find the critical points: . The derivative is zero at and . Only lies in , so we ignore .  The end point is included, so we use the function value . The end point is not included, so we cannot use . Instead we use a limit.      Why it matters  -value     included end point      critical point      excluded end point  (as a limit only)    The highest value is , and it is reached at . The lowest value, , is only a limit as approaches from the left. The range is .  The global maximum is , which occurs at . There is no global minimum. The function is decreasing on , so for every in the interval there is another -value closer to with a lower output, and the value is never reached.     "
},
{
  "id": "notes-week-12-13-3-3",
  "level": "2",
  "url": "notes-week-12-13.html#notes-week-12-13-3-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "critical points concave up concave down local maximum local minimum inflection point "
},
{
  "id": "A1-checkpoint",
  "level": "2",
  "url": "notes-week-12-13.html#A1-checkpoint",
  "type": "Checkpoint",
  "number": "19",
  "title": "A1.",
  "body": " A1   A function has a derivative Using information about the derivatives and , describe the intervals on which is increasing, decreasing, concave up, and concave down, and identify the -coordinates of any local extremes.    The derivative is defined everywhere, so the critical points of are the zeros of the factored form : , , and .  We test the sign of on each interval, using the factored form to keep the arithmetic simple.    Interval        Sign of        Behavior of  increasing  decreasing  increasing  decreasing    So is increasing on and on , and is decreasing on and on .  The function changes from increasing to decreasing at and at , so has a local maximum at each of those -values. The function changes from decreasing to increasing at , so has a local minimum at .  For concavity we differentiate the expanded form again: . The critical points of are the zeros of , which are and . Testing the sign of gives the following sign chart.    Interval       Sign of       Concavity of  concave down  concave up  concave down    So is concave up on and concave down on and on . The concavity changes at and at , so these are the -coordinates of the inflection points.   "
},
{
  "id": "A2-checkpoint",
  "level": "2",
  "url": "notes-week-12-13.html#A2-checkpoint",
  "type": "Checkpoint",
  "number": "20",
  "title": "A2.",
  "body": " A2   Find the function such that and .    We use the reverse power rule on each term.   Now we use to find .   Therefore .   "
},
{
  "id": "notes-week-12-13-5-3",
  "level": "2",
  "url": "notes-week-12-13.html#notes-week-12-13-5-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "global maximum global minimum "
},
{
  "id": "A4-checkpoint",
  "level": "2",
  "url": "notes-week-12-13.html#A4-checkpoint",
  "type": "Checkpoint",
  "number": "21",
  "title": "A4.",
  "body": " A4   Find the global maximum and the global minimum of on the interval , if they exist. For each one that exists, state the value of the extreme and the -value where it occurs.    The interval is not closed, so the Extreme Value Theorem does not guarantee that both extremes exist. We find the range of the function on the interval and then decide.  We find the critical points: . The derivative is zero at and . Only lies in , so we ignore .  The end point is included, so we use the function value . The end point is not included, so we cannot use . Instead we use a limit.      Why it matters  -value     included end point      critical point      excluded end point  (as a limit only)    The highest value is , and it is reached at . The lowest value, , is only a limit as approaches from the left. The range is .  The global maximum is , which occurs at . There is no global minimum. The function is decreasing on , so for every in the interval there is another -value closer to with a lower output, and the value is never reached.   "
},
{
  "id": "notes-week-14-15",
  "level": "1",
  "url": "notes-week-14-15.html",
  "type": "Section",
  "number": "",
  "title": "Week 14 and Week 15",
  "body": " Week 14 and Week 15   During these weeks, we defined the derivative as a limit and used that definition to compute derivatives and to decide when a derivative exists. We then developed rules for differentiating sums, products, quotients, powers, and compositions. Finally, we applied those rules to formulas involving unspecified functions and to related rates.    D1 Differentiability at a Point   D1  I can characterize differentiability at various points based on a graph and a piecewise-defined function.   Note: the assessment will focus on piecewise-defined formulas.  What do I need to understand?   To be differentiable at means that exists, meaning that the limit defining exists.    A function must be continuous at a point before it can be differentiable there.  Evaluate the left and right limits of at the point in question.  Evaluate the function value and determine whether it matches the limits.  If the function is not continuous at , then it is not differentiable there.      When a function is continuous at and we know for and for , we also need to check whether the limits of from the two sides agree.   If , then equals that common value.    If the one-sided limits do not agree, then is undefined. This corresponds to the graph having a corner at rather than a single tangent line.         D1   Determine whether exists, and if so, state its value.     First, evaluate the function at . Since satisfies , we use the formula : .  Next, find the one-sided limits of . To the left of the formula is , and to the right it is . Both limits equal , so is continuous at .  Now that we know is continuous, we differentiate each formula on its own side: .  Then find the one-sided limits of .    Conclusion: the function is continuous at and the one-sided limits of agree, so exists and .     D1   Determine whether exists, and if so, state its value.     First, evaluate the function at . Since satisfies , we use the formula : .  Next, find the one-sided limits of . To the left of the formula is , and to the right it is . Both limits equal , so is continuous at .  Now that we know is continuous, we differentiate each formula on its own side: .  Then find the one-sided limits of .    Conclusion: the function is continuous at , but the one-sided limits of do not agree since . Therefore does not exist. The graph has a corner at .      D2 The Definition of the Derivative   D2  I can apply the definition of the derivative to polynomial and algebraic functions (involving root or quotient).   Note: the assessment will only include polynomials or quotients.  What do I need to understand?   You must memorize and be able to use the definition of the derivative, .    To use the definition:  Identify .  Substitute for every to find , and then expand.   Use the formulas for and to simplify .   Factor out of the numerator and cancel it with the in the denominator.  Take the limit as .  Compare the result with the that you find using the derivative rules.        D2   For , use the definition of the derivative to compute .    Substitute for every and expand.   When we subtract , the entire formula for is being subtracted. We must put it in parentheses so that the negative sign is distributed to every term. Without the parentheses, the last term would wrongly be instead of , and the terms would not cancel.  Now take the limit. This agrees with the derivative rules, which give .     D2   For , use the definition of the derivative to compute .    Substitute for every and expand.   To combine the two fractions in , we need a common denominator . The two denominators, and , look similar but they are not the same. We multiply the top and bottom of each fraction by the other fraction's denominator.   Next, distribute the terms in the numerator and subtract. Keep the second product in parentheses until the negative sign has been distributed.   Dividing by cancels the factor of in the numerator.   Now take the limit. This agrees with the quotient rule: .      D4 Applying Derivative Rules   D4  I can apply derivative rules to find the derivative of polynomial and rational functions, and of a composition involving powers.   What do I need to understand?   The rules of differentiation from :  Sum Rule:   Constant Multiple Rule:  for any constant  Product Rule:   Reciprocal Rule:   Quotient Rule:   Chain Rule:       We also use the power rule , . A square root is actually a power of , and a cube root is a power of .    To determine which rule to use, look at the formula and deconstruct it as a combination of two functions (outcome F3). The last operation tells us which combination we have, and that tells us which rule we need.      D4   Compute .    The last operation is a subtraction, so we differentiate each term separately.  The first term, , is a product. Its second factor, , is a composition, so it needs the chain rule: . The product rule then gives .  The second term is a quotient, so we use the quotient rule: .  Subtracting the second derivative from the first, .      D5 Derivative Rules with Abstract Functions   D5  I can apply derivative rules in an abstract setting to calculate a general derivative and its value at a point.   What do I need to understand?   Use exactly the same rules as before. This time, whenever some other function appears, such as or , we represent its derivative using prime notation.    For example, requires the chain rule with outer function and inner formula , so .    When evaluating the formula at a point, substitute the value for everywhere it appears, exactly as it appears, before evaluating any functions.    For example, if and we need , we evaluate using to get .      D5   Suppose is a function with the following values of and of its derivative .                      Define . Find and use it to determine .    The last operation is a product of and . The second factor is a composition with the power as the outer function and inside, so . By the product rule, .  Now substitute everywhere appears, and then use and .      "
},
{
  "id": "notes-week-14-15-3-4",
  "level": "2",
  "url": "notes-week-14-15.html#notes-week-14-15-3-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "differentiable corner "
},
{
  "id": "D1-checkpoint-equal-slopes",
  "level": "2",
  "url": "notes-week-14-15.html#D1-checkpoint-equal-slopes",
  "type": "Checkpoint",
  "number": "22",
  "title": "D1.",
  "body": " D1   Determine whether exists, and if so, state its value.     First, evaluate the function at . Since satisfies , we use the formula : .  Next, find the one-sided limits of . To the left of the formula is , and to the right it is . Both limits equal , so is continuous at .  Now that we know is continuous, we differentiate each formula on its own side: .  Then find the one-sided limits of .    Conclusion: the function is continuous at and the one-sided limits of agree, so exists and .   "
},
{
  "id": "D1-checkpoint-corner",
  "level": "2",
  "url": "notes-week-14-15.html#D1-checkpoint-corner",
  "type": "Checkpoint",
  "number": "23",
  "title": "D1.",
  "body": " D1   Determine whether exists, and if so, state its value.     First, evaluate the function at . Since satisfies , we use the formula : .  Next, find the one-sided limits of . To the left of the formula is , and to the right it is . Both limits equal , so is continuous at .  Now that we know is continuous, we differentiate each formula on its own side: .  Then find the one-sided limits of .    Conclusion: the function is continuous at , but the one-sided limits of do not agree since . Therefore does not exist. The graph has a corner at .   "
},
{
  "id": "D2-checkpoint-polynomial",
  "level": "2",
  "url": "notes-week-14-15.html#D2-checkpoint-polynomial",
  "type": "Checkpoint",
  "number": "24",
  "title": "D2.",
  "body": " D2   For , use the definition of the derivative to compute .    Substitute for every and expand.   When we subtract , the entire formula for is being subtracted. We must put it in parentheses so that the negative sign is distributed to every term. Without the parentheses, the last term would wrongly be instead of , and the terms would not cancel.  Now take the limit. This agrees with the derivative rules, which give .   "
},
{
  "id": "D2-checkpoint-rational",
  "level": "2",
  "url": "notes-week-14-15.html#D2-checkpoint-rational",
  "type": "Checkpoint",
  "number": "25",
  "title": "D2.",
  "body": " D2   For , use the definition of the derivative to compute .    Substitute for every and expand.   To combine the two fractions in , we need a common denominator . The two denominators, and , look similar but they are not the same. We multiply the top and bottom of each fraction by the other fraction's denominator.   Next, distribute the terms in the numerator and subtract. Keep the second product in parentheses until the negative sign has been distributed.   Dividing by cancels the factor of in the numerator.   Now take the limit. This agrees with the quotient rule: .   "
},
{
  "id": "notes-week-14-15-5-3",
  "level": "2",
  "url": "notes-week-14-15.html#notes-week-14-15-5-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Sum Rule: Constant Multiple Rule: Product Rule: Reciprocal Rule: Quotient Rule: Chain Rule: power rule "
},
{
  "id": "D4-checkpoint",
  "level": "2",
  "url": "notes-week-14-15.html#D4-checkpoint",
  "type": "Checkpoint",
  "number": "26",
  "title": "D4.",
  "body": " D4   Compute .    The last operation is a subtraction, so we differentiate each term separately.  The first term, , is a product. Its second factor, , is a composition, so it needs the chain rule: . The product rule then gives .  The second term is a quotient, so we use the quotient rule: .  Subtracting the second derivative from the first, .   "
},
{
  "id": "D5-checkpoint",
  "level": "2",
  "url": "notes-week-14-15.html#D5-checkpoint",
  "type": "Checkpoint",
  "number": "27",
  "title": "D5.",
  "body": " D5   Suppose is a function with the following values of and of its derivative .                      Define . Find and use it to determine .    The last operation is a product of and . The second factor is a composition with the power as the outer function and inside, so . By the product rule, .  Now substitute everywhere appears, and then use and .    "
},
{
  "id": "activity-linear-relations-slope",
  "level": "1",
  "url": "activity-linear-relations-slope.html",
  "type": "Worksheet",
  "number": "",
  "title": "Building Linear Relations from Change",
  "body": " Building Linear Relations from Change    Recognize a proportional relationship between two variables and identify its proportionality constant.  Calculate slope as an average rate of change, and explain why it does not depend on which two data points are used to compute it.  Write the equation of a linear relation in point-slope form, understood as a starting value plus an amount of change.     Today's activity is our first as a class using this format. You will work in your assigned group, moving through the questions together rather than racing ahead individually — the goal is that everyone in the group can explain why an answer is correct, not just what the answer is.  Each group member takes one of the following roles for the activity:    Role  Responsibility    Manager  Keeps the group on task and on pace; makes sure everyone has spoken before the group moves on; asks the instructor for help if the group is stuck after trying on its own.    Recorder  Writes the group's agreed-on answers, in the group's own words; notes any question the group could not resolve.    Spokesperson  Speaks for the group during whole-class discussion and can explain why the group answered as it did, not just what was written.    Reflector  Checks in periodically on whether everyone understands, not just whether the group is moving forward; leads a short end-of-activity check-in on what worked.    In a group of three, the Manager also takes on the Reflector's check-in duties.    Model 1: Paying at the Pump   Gasoline at a particular station costs per gallon. The table below shows the price paid for several purchase amounts. Fill in the two missing entries before answering the questions.    Gallons purchased  4  7  10  15    Price paid ($)  13.00   32.50       For each column, compute (price paid) ÷ (gallons purchased). What do you notice?    Pick two different columns and compute (change in price) ÷ (change in gallons) between them. Then try a different pair of columns. Does the pair you choose matter? Explain.    Write a sentence describing price in terms of gallons purchased, using the constant you found (for example, “price is ___ times the number of gallons”).    If a customer purchased gallons, what would they pay? Why must this be true for this kind of relationship between two variables?     Checkpoint: A Different Rate   A veterinarian prescribes a medication at a fixed rate of mg per kilogram of the animal's body weight.    Body weight (kg)  6  10  18    Dose (mg)  30   90      Fill in the missing dose. What is the proportionality constant here, and what does it mean physically?    Without adding a new column to the table, predict the dose for a 25 kg animal.     Model 2: Mile Markers on the Highway   A car is driving on a highway at a constant speed. A passenger records the mile marker the car is passing at several clock times, along with how many minutes have passed since 1:00 pm.    Clock time  1:15 pm  1:30 pm  1:50 pm  2:30 pm    Minutes after 1:00 pm ( )  15  30  50  90    Mile marker ( )  42  60  84  132      Using the row, find the change in time and the change in mile marker between the 1:15 pm and 1:30 pm readings. Express this as a rate in miles per minute.    Repeat using the 1:50 pm and 2:30 pm readings, and again using the 1:15 pm and 1:50 pm readings. Do you still get the same rate? What everyday word describes this rate, and what is it in miles per hour?    The 1:15 pm reading has , and the 2:30 pm reading has — exactly six times as much elapsed time since 1:00 pm. Is the mile marker at 2:30 pm six times the mile marker at 1:15 pm? Compute both and compare. Is the mile marker proportional to ? Compare this to what you found about the price of gas in Model 1, and explain the difference.    Using the 1:15 pm reading ( , ) and the rate you found, write an equation relating and using the structure (mile marker) = (mile marker at ) + (rate) × ( − 15) .    Use your equation to predict the mile marker when , that is, at 1:00 pm. Was this a point you had already recorded in the table? What does this predicted value represent?      The constant rate you found in Model 2 is called the slope of the relation, or its average rate of change . The equation you built in Task 4 has the same structure as called point-slope form , where is any known point on the relation and is the slope. It says exactly what you wrote: a new value equals a starting value plus the slope times how far you've moved from that starting point.     Applying the Idea: A Growing Plant   A plant is measured twice after it is potted: it is inches tall after weeks, and inches tall after weeks. Assume it grows at a constant rate.    Find the plant's growth rate, in inches per week.    Using one of the two given measurements, write an equation for the plant's height in terms of the number of weeks since it was potted, in point-slope form.    Use your equation to find the plant's height when . Does it make sense for a newly potted plant to already have some height? Was the plant's height proportional to the number of weeks since potting? Explain.    Rewrite your equation in the form . What does represent in this situation? Was it one of the two measurements you were originally given?    Predict the plant's height at weeks.    "
},
{
  "id": "obj-linear-relations-slope",
  "level": "2",
  "url": "activity-linear-relations-slope.html#obj-linear-relations-slope",
  "type": "Objectives",
  "number": "",
  "title": "",
  "body": "  Recognize a proportional relationship between two variables and identify its proportionality constant.  Calculate slope as an average rate of change, and explain why it does not depend on which two data points are used to compute it.  Write the equation of a linear relation in point-slope form, understood as a starting value plus an amount of change.   "
},
{
  "id": "ex-model1-gas-pump",
  "level": "2",
  "url": "activity-linear-relations-slope.html#ex-model1-gas-pump",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Model 1: Paying at the Pump.",
  "body": " Model 1: Paying at the Pump   Gasoline at a particular station costs per gallon. The table below shows the price paid for several purchase amounts. Fill in the two missing entries before answering the questions.    Gallons purchased  4  7  10  15    Price paid ($)  13.00   32.50       For each column, compute (price paid) ÷ (gallons purchased). What do you notice?    Pick two different columns and compute (change in price) ÷ (change in gallons) between them. Then try a different pair of columns. Does the pair you choose matter? Explain.    Write a sentence describing price in terms of gallons purchased, using the constant you found (for example, “price is ___ times the number of gallons”).    If a customer purchased gallons, what would they pay? Why must this be true for this kind of relationship between two variables?   "
},
{
  "id": "ex-model1-checkpoint",
  "level": "2",
  "url": "activity-linear-relations-slope.html#ex-model1-checkpoint",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Checkpoint: A Different Rate.",
  "body": " Checkpoint: A Different Rate   A veterinarian prescribes a medication at a fixed rate of mg per kilogram of the animal's body weight.    Body weight (kg)  6  10  18    Dose (mg)  30   90      Fill in the missing dose. What is the proportionality constant here, and what does it mean physically?    Without adding a new column to the table, predict the dose for a 25 kg animal.   "
},
{
  "id": "ex-model2-mile-marker",
  "level": "2",
  "url": "activity-linear-relations-slope.html#ex-model2-mile-marker",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Model 2: Mile Markers on the Highway.",
  "body": " Model 2: Mile Markers on the Highway   A car is driving on a highway at a constant speed. A passenger records the mile marker the car is passing at several clock times, along with how many minutes have passed since 1:00 pm.    Clock time  1:15 pm  1:30 pm  1:50 pm  2:30 pm    Minutes after 1:00 pm ( )  15  30  50  90    Mile marker ( )  42  60  84  132      Using the row, find the change in time and the change in mile marker between the 1:15 pm and 1:30 pm readings. Express this as a rate in miles per minute.    Repeat using the 1:50 pm and 2:30 pm readings, and again using the 1:15 pm and 1:50 pm readings. Do you still get the same rate? What everyday word describes this rate, and what is it in miles per hour?    The 1:15 pm reading has , and the 2:30 pm reading has — exactly six times as much elapsed time since 1:00 pm. Is the mile marker at 2:30 pm six times the mile marker at 1:15 pm? Compute both and compare. Is the mile marker proportional to ? Compare this to what you found about the price of gas in Model 1, and explain the difference.    Using the 1:15 pm reading ( , ) and the rate you found, write an equation relating and using the structure (mile marker) = (mile marker at ) + (rate) × ( − 15) .    Use your equation to predict the mile marker when , that is, at 1:00 pm. Was this a point you had already recorded in the table? What does this predicted value represent?   "
},
{
  "id": "def-slope-point-slope",
  "level": "2",
  "url": "activity-linear-relations-slope.html#def-slope-point-slope",
  "type": "Definition",
  "number": "28",
  "title": "",
  "body": "  The constant rate you found in Model 2 is called the slope of the relation, or its average rate of change . The equation you built in Task 4 has the same structure as called point-slope form , where is any known point on the relation and is the slope. It says exactly what you wrote: a new value equals a starting value plus the slope times how far you've moved from that starting point.   "
},
{
  "id": "ex-application-plant",
  "level": "2",
  "url": "activity-linear-relations-slope.html#ex-application-plant",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Applying the Idea: A Growing Plant.",
  "body": " Applying the Idea: A Growing Plant   A plant is measured twice after it is potted: it is inches tall after weeks, and inches tall after weeks. Assume it grows at a constant rate.    Find the plant's growth rate, in inches per week.    Using one of the two given measurements, write an equation for the plant's height in terms of the number of weeks since it was potted, in point-slope form.    Use your equation to find the plant's height when . Does it make sense for a newly potted plant to already have some height? Was the plant's height proportional to the number of weeks since potting? Explain.    Rewrite your equation in the form . What does represent in this situation? Was it one of the two measurements you were originally given?    Predict the plant's height at weeks.   "
},
{
  "id": "activity-interval-union-intersection",
  "level": "1",
  "url": "activity-interval-union-intersection.html",
  "type": "Worksheet",
  "number": "",
  "title": "Union and Intersection of Intervals",
  "body": " Union and Intersection of Intervals   Today's problems are ordered so that you meet one new wrinkle at a time instead of all at once. We will start with clearly overlapping intervals to get the mechanics down, then look closely at what happens when two intervals share a single boundary point, then at intervals with a genuine gap between them. After that we will chain three sets together, and finish by intersecting two sets that are each already written as a union of two intervals.  Sketch each set on a number line before you write down an answer — it will save you from the most common mistakes.    Section 1 — Warm-Up: Clearly Overlapping Intervals   For each pair below, find and .    Problem 1  ,    Problem 2  ,    Problem 3  ,    Problem 4  ,     Section 2 — Adjacent Intervals: The Endpoint Decides Everything   Each of the four pairs below uses the same two numbers as endpoints — only whether each set includes or excludes the shared value changes. Sketch each pair on a number line before answering. For each pair, find and , and answer: can the union be written as a single interval? Why or why not?    Problem 5  , (both closed at )    Problem 6  , (open at in , closed at in )    Problem 7  , (closed at in , open at in )    Problem 8  , (both open at )    Discussion   In Problem 5, the intersection is not empty, but it is not a normal interval either — what is it?  In Problem 8, the union is missing only one point — why does that single missing point stop it from being written as one interval?      Section 3 — True Gaps: Non-Overlapping Intervals   For each pair below, find and .    Problem 9  ,    Problem 10  ,    Problem 11  ,     Section 4 — Chaining It Together   Build the union of the first three sets, then intersect that result with the last set.    Problem 12    , , , . Find .     Problem 13    , , , . Find .      Section 5 — Capstone: Intersecting Two Compound Sets   Sketch and on two number lines, one above the other (or use two colors on the same line). Shade every piece of , then shade every piece of . The intersection is exactly wherever both shadings overlap — read the overlapping stretches straight off the picture, write each one as an interval (or as a single point, if that is all the overlap is), and combine them.  If you want the algebraic shorthand for what your picture just showed: when and , Each term is just one of the double-shaded stretches you already found — the picture and the formula describe the same thing.    Problem 14 (warm-up — is a single interval)   , . Find .     Problem 15   , . Find .     Problem 16   , . Find .     Problem 17 — Challenge    , . Find . (Somewhere the shading only touches, without overlapping into a stretch — what does that piece of the intersection look like?)      Section 6 — Build-Your-Own (Paired Activity)   Write your own set as a union of two intervals of your choosing, aiming to include at least one interesting boundary. Trade with a partner and compute together.    Your set  Write your set here.    With your partner   Compute together. How many pieces does your intersection have? Could you have chosen your intervals so that the intersection was ? So that it was a single point?     "
},
{
  "id": "ex-s1-warmup",
  "level": "2",
  "url": "activity-interval-union-intersection.html#ex-s1-warmup",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1 — Warm-Up: Clearly Overlapping Intervals.",
  "body": " Section 1 — Warm-Up: Clearly Overlapping Intervals   For each pair below, find and .    Problem 1  ,    Problem 2  ,    Problem 3  ,    Problem 4  ,   "
},
{
  "id": "ex-s2-adjacent",
  "level": "2",
  "url": "activity-interval-union-intersection.html#ex-s2-adjacent",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2 — Adjacent Intervals: The Endpoint Decides Everything.",
  "body": " Section 2 — Adjacent Intervals: The Endpoint Decides Everything   Each of the four pairs below uses the same two numbers as endpoints — only whether each set includes or excludes the shared value changes. Sketch each pair on a number line before answering. For each pair, find and , and answer: can the union be written as a single interval? Why or why not?    Problem 5  , (both closed at )    Problem 6  , (open at in , closed at in )    Problem 7  , (closed at in , open at in )    Problem 8  , (both open at )    Discussion   In Problem 5, the intersection is not empty, but it is not a normal interval either — what is it?  In Problem 8, the union is missing only one point — why does that single missing point stop it from being written as one interval?    "
},
{
  "id": "ex-s3-gaps",
  "level": "2",
  "url": "activity-interval-union-intersection.html#ex-s3-gaps",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3 — True Gaps: Non-Overlapping Intervals.",
  "body": " Section 3 — True Gaps: Non-Overlapping Intervals   For each pair below, find and .    Problem 9  ,    Problem 10  ,    Problem 11  ,   "
},
{
  "id": "ex-s4-chaining",
  "level": "2",
  "url": "activity-interval-union-intersection.html#ex-s4-chaining",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4 — Chaining It Together.",
  "body": " Section 4 — Chaining It Together   Build the union of the first three sets, then intersect that result with the last set.    Problem 12    , , , . Find .     Problem 13    , , , . Find .    "
},
{
  "id": "ex-s5-capstone",
  "level": "2",
  "url": "activity-interval-union-intersection.html#ex-s5-capstone",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "Section 5 — Capstone: Intersecting Two Compound Sets.",
  "body": " Section 5 — Capstone: Intersecting Two Compound Sets   Sketch and on two number lines, one above the other (or use two colors on the same line). Shade every piece of , then shade every piece of . The intersection is exactly wherever both shadings overlap — read the overlapping stretches straight off the picture, write each one as an interval (or as a single point, if that is all the overlap is), and combine them.  If you want the algebraic shorthand for what your picture just showed: when and , Each term is just one of the double-shaded stretches you already found — the picture and the formula describe the same thing.    Problem 14 (warm-up — is a single interval)   , . Find .     Problem 15   , . Find .     Problem 16   , . Find .     Problem 17 — Challenge    , . Find . (Somewhere the shading only touches, without overlapping into a stretch — what does that piece of the intersection look like?)    "
},
{
  "id": "ex-s6-build-your-own",
  "level": "2",
  "url": "activity-interval-union-intersection.html#ex-s6-build-your-own",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "Section 6 — Build-Your-Own (Paired Activity).",
  "body": " Section 6 — Build-Your-Own (Paired Activity)   Write your own set as a union of two intervals of your choosing, aiming to include at least one interesting boundary. Trade with a partner and compute together.    Your set  Write your set here.    With your partner   Compute together. How many pieces does your intersection have? Could you have chosen your intervals so that the intersection was ? So that it was a single point?    "
},
{
  "id": "activity-inverse-operations",
  "level": "1",
  "url": "activity-inverse-operations.html",
  "type": "Worksheet",
  "number": "",
  "title": "Method of Isolation: Solving by Inverse Operations",
  "body": " Method of Isolation: Solving by Inverse Operations   A formula is a set of instructions applied to a number , in a specific order . Solving an equation built from that formula means undoing the instructions in reverse order. This is called isolating  .  Work with your group. In this exercise, we will be deliberate in thinking through the order of operations. It will be like thinking about the formula as a story of operations that act on in turn. For each problem, clearly identify the forward story first before you try to solve anything.    Section 1: A Straightforward Story    The formula tells this story: Start with , multiply by , then add . Fill in the blank below the same way.         To solve , undo the story in reverse, undoing the last operation first. Fill in every blank, including the operation labels on the arrows.     What is ? Check your answer in the original equation.      Now do the same thing symbolically. Solve for by undoing the story.     Why must you undo \"multiply by \" last , even though it happened first in the forward story?      Solve each equation by writing and then undoing its story. Show both stories.                Section 2: Slightly More Complicated   Now consider . It's tempting to say the last step is divide by , but that's not the same kind of operation as before. Here is inside the formula you're dividing by . As an action happening to , it is not actually division. Instead, we remember that dividing by a quantity is the same as multiplying by its reciprocal .     Fill in the forward story for . ( Recip. means take the reciprocal. )         The reciprocal action is its own inverse: taking the reciprocal of a reciprocal gets you back where you started. Given that fact, what four steps and in what order will undo the actions in the story above? For this task, describe them in words. In the next task, you'll use the actions.      Solve by undoing the story, one arrow at a time — both sides together. Undo the outer two actions first to get down to an equation in , then finish it off just like Section 1. Fill in every blank.     Bring the value you just found down into the equation below.     Check your answer in the original equation.      Solve the same way. If your group has time, also solve for in terms of , , , and .     "
},
{
  "id": "activity-inverse-operations-2-1",
  "level": "2",
  "url": "activity-inverse-operations.html#activity-inverse-operations-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "isolating "
},
{
  "id": "ex-linear-story",
  "level": "2",
  "url": "activity-inverse-operations.html#ex-linear-story",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: A Straightforward Story.",
  "body": " Section 1: A Straightforward Story    The formula tells this story: Start with , multiply by , then add . Fill in the blank below the same way.         To solve , undo the story in reverse, undoing the last operation first. Fill in every blank, including the operation labels on the arrows.     What is ? Check your answer in the original equation.      Now do the same thing symbolically. Solve for by undoing the story.     Why must you undo \"multiply by \" last , even though it happened first in the forward story?      Solve each equation by writing and then undoing its story. Show both stories.              "
},
{
  "id": "ex-rational-story",
  "level": "2",
  "url": "activity-inverse-operations.html#ex-rational-story",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Slightly More Complicated.",
  "body": " Section 2: Slightly More Complicated   Now consider . It's tempting to say the last step is divide by , but that's not the same kind of operation as before. Here is inside the formula you're dividing by . As an action happening to , it is not actually division. Instead, we remember that dividing by a quantity is the same as multiplying by its reciprocal .     Fill in the forward story for . ( Recip. means take the reciprocal. )         The reciprocal action is its own inverse: taking the reciprocal of a reciprocal gets you back where you started. Given that fact, what four steps and in what order will undo the actions in the story above? For this task, describe them in words. In the next task, you'll use the actions.      Solve by undoing the story, one arrow at a time — both sides together. Undo the outer two actions first to get down to an equation in , then finish it off just like Section 1. Fill in every blank.     Bring the value you just found down into the equation below.     Check your answer in the original equation.      Solve the same way. If your group has time, also solve for in terms of , , , and .    "
},
{
  "id": "activity-polynomial-sign-behavior",
  "level": "1",
  "url": "activity-polynomial-sign-behavior.html",
  "type": "Worksheet",
  "number": "",
  "title": "Sign Behavior of Factored Polynomials",
  "body": " Sign Behavior of Factored Polynomials   When a formula is written in factored form, its graph's sign (positive or negative) is controlled entirely by its roots. Today you will use Desmos to discover how. We will use what you notice today to solve equations and inequalities later.  Work through Sections 1-3 on your own, using your own computer or mobile device. Either scan the QR code or open the link shown. After Section 3, compare what you find with your neighbor, then work Section 4 together.    Section 1: One Root, Changing Multiplicity   Open the first Desmos page below. It graphs , with a slider for .    QR code linking to the Desmos graph for Section 1.          Set to each value below. For each one, record the sign of just to the left and just to the right of the root at , and whether the graph crosses the axis there or just touches it.     Sign for  Sign for  Cross or touch?   1  2  3  4       What determines whether the graph crosses or just touches at ? Write a one-sentence rule.      Section 2: Two Roots, Two Independent Exponents   Open the second Desmos page below. It graphs , with separate sliders for and .    QR code linking to the Desmos graph for Section 2.          Try at least three different combinations of and , including at least one even and one odd value for each. Record the sign of in each of the three intervals below.      Sign for  Sign for  Sign for           Does changing ever affect whether the graph crosses or touches at ? Does changing ever affect what happens at ? What does that tell you about how the two roots interact?      Section 3: Predict, Then Check   Do not open the Desmos page yet. Consider .     Before touching Desmos, predict the sign of in each interval below.    Interval  Predicted sign            Now open the Desmos page below. It starts with the placeholder formula . Change the polynomial from to and check your prediction. Where, if anywhere, were you wrong? Update your table above if needed.    QR code linking to the Desmos graph for Sections 3 and 4.           Use what you have seen in Sections 1-3 to make a single rule: given a polynomial in factored form, how do you decide whether the graph crosses or touches the axis at each root?      Suppose you multiplied your polynomial from this section by . Which of your answers above would change, and which would stay the same?      Section 4: Construct One Yourself (with your partner)   Compare your rule from Section 3 with your neighbor's rule. Then work together to build polynomials with the sign behavior described below. Use the last Desmos page to check your work. A constant multiple in front of your factored formula is allowed if you need.     Build a polynomial, in factored form, with a root at where the graph touches without crossing, a root at where it crosses, and a root at where it crosses, and so that is negative for . Check it in Desmos, then write your final formula below.      If you have time: build a second polynomial with a root at where the graph touches, a root at where it crosses, and a root at where it touches so that is negative for .     "
},
{
  "id": "ex-one-root",
  "level": "2",
  "url": "activity-polynomial-sign-behavior.html#ex-one-root",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: One Root, Changing Multiplicity.",
  "body": " Section 1: One Root, Changing Multiplicity   Open the first Desmos page below. It graphs , with a slider for .    QR code linking to the Desmos graph for Section 1.          Set to each value below. For each one, record the sign of just to the left and just to the right of the root at , and whether the graph crosses the axis there or just touches it.     Sign for  Sign for  Cross or touch?   1  2  3  4       What determines whether the graph crosses or just touches at ? Write a one-sentence rule.    "
},
{
  "id": "ex-two-roots",
  "level": "2",
  "url": "activity-polynomial-sign-behavior.html#ex-two-roots",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Two Roots, Two Independent Exponents.",
  "body": " Section 2: Two Roots, Two Independent Exponents   Open the second Desmos page below. It graphs , with separate sliders for and .    QR code linking to the Desmos graph for Section 2.          Try at least three different combinations of and , including at least one even and one odd value for each. Record the sign of in each of the three intervals below.      Sign for  Sign for  Sign for           Does changing ever affect whether the graph crosses or touches at ? Does changing ever affect what happens at ? What does that tell you about how the two roots interact?    "
},
{
  "id": "ex-predict-check",
  "level": "2",
  "url": "activity-polynomial-sign-behavior.html#ex-predict-check",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Predict, Then Check.",
  "body": " Section 3: Predict, Then Check   Do not open the Desmos page yet. Consider .     Before touching Desmos, predict the sign of in each interval below.    Interval  Predicted sign            Now open the Desmos page below. It starts with the placeholder formula . Change the polynomial from to and check your prediction. Where, if anywhere, were you wrong? Update your table above if needed.    QR code linking to the Desmos graph for Sections 3 and 4.           Use what you have seen in Sections 1-3 to make a single rule: given a polynomial in factored form, how do you decide whether the graph crosses or touches the axis at each root?      Suppose you multiplied your polynomial from this section by . Which of your answers above would change, and which would stay the same?    "
},
{
  "id": "ex-construct",
  "level": "2",
  "url": "activity-polynomial-sign-behavior.html#ex-construct",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Construct One Yourself (with your partner).",
  "body": " Section 4: Construct One Yourself (with your partner)   Compare your rule from Section 3 with your neighbor's rule. Then work together to build polynomials with the sign behavior described below. Use the last Desmos page to check your work. A constant multiple in front of your factored formula is allowed if you need.     Build a polynomial, in factored form, with a root at where the graph touches without crossing, a root at where it crosses, and a root at where it crosses, and so that is negative for . Check it in Desmos, then write your final formula below.      If you have time: build a second polynomial with a root at where the graph touches, a root at where it crosses, and a root at where it touches so that is negative for .    "
},
{
  "id": "activity-rational-sign-behavior",
  "level": "1",
  "url": "activity-rational-sign-behavior.html",
  "type": "Worksheet",
  "number": "",
  "title": "Sign Behavior of Rational Expressions",
  "body": " Sign Behavior of Rational Expressions   On the last activity, you found a rule for the sign of a polynomial near each of its roots, based on whether that root's factor has an odd or even exponent. Today we ask the same question when a polynomial is divided by another polynomial.  A new kind of point shows up: a value of where the denominator is . The function is undefined there instead of equal to zero, but it still marks the edge of an interval on your number line, and the same odd\/even rule tells you whether the sign changes there.    Section 1: One Factor, Now in the Denominator   Open the first Desmos page below. It graphs , with a slider for .    QR code linking to the Desmos graph for Section 1.          Each number line below is already labeled with a value of . For each one, mark and label the sign of on each side.    A blank number line with arrows on both ends, with the label $f(x)=1\/(x-2)^1$ to its right.       A blank number line with arrows on both ends, with the label $f(x)=1\/(x-2)^2$ to its right.       A blank number line with arrows on both ends, with the label $f(x)=1\/(x-2)^3$ to its right.       A blank number line with arrows on both ends, with the label $f(x)=1\/(x-2)^4$ to its right.         At , is undefined instead of zero. There is no point on the graph there, it instead has an asymptote. Does the even\/odd rule you found for roots of polynomials still work for this new formula at ?      Section 2: One Root, One Discontinuity   Open the second Desmos page below. It graphs , with separate sliders for and .    QR code linking to the Desmos graph for Section 2.          Try at least three combinations of and , including at least one even and one odd value for each. For each one, write your formula next to the number line, then mark and and label the sign of in each interval.    A blank number line with arrows on both ends, with the label $f(x) = $ to its right and blank space to write in the chosen formula.       A blank number line with arrows on both ends, with the label $f(x) = $ to its right and blank space to write in the chosen formula.       A blank number line with arrows on both ends, with the label $f(x) = $ to its right and blank space to write in the chosen formula.       A blank number line with arrows on both ends, with the label $f(x) = $ to its right and blank space to write in the chosen formula.         Does changing ever affect whether the graph crosses or touches at ? Does changing ever affect whether the sign changes at the discontinuity ? What does that tell you about numerator and denominator factors?      Section 3: Build the Diagram, Then Check   Do not open Desmos yet. Consider      Mark all four boundary points on the number line below: the two roots and the two discontinuities. Determine the sign of in one interval, then use the odd\/even rule to fill in every other interval. Label each interval with a sign, and mark each discontinuity clearly so it isn't mistaken for a root.    A blank number line with arrows on both ends, for marking boundary points and signs by hand.         After your diagram above is complete, open the Desmos page below to check it. Replace the given formula with that needed for this problem and compare the graph to your prediction.    QR code linking to the Desmos graph for Section 3 (shared with Activity 05).           Where, if anywhere, did your diagram disagree with the graph? What did you fix?     "
},
{
  "id": "ex-one-factor-rational",
  "level": "2",
  "url": "activity-rational-sign-behavior.html#ex-one-factor-rational",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: One Factor, Now in the Denominator.",
  "body": " Section 1: One Factor, Now in the Denominator   Open the first Desmos page below. It graphs , with a slider for .    QR code linking to the Desmos graph for Section 1.          Each number line below is already labeled with a value of . For each one, mark and label the sign of on each side.    A blank number line with arrows on both ends, with the label $f(x)=1\/(x-2)^1$ to its right.       A blank number line with arrows on both ends, with the label $f(x)=1\/(x-2)^2$ to its right.       A blank number line with arrows on both ends, with the label $f(x)=1\/(x-2)^3$ to its right.       A blank number line with arrows on both ends, with the label $f(x)=1\/(x-2)^4$ to its right.         At , is undefined instead of zero. There is no point on the graph there, it instead has an asymptote. Does the even\/odd rule you found for roots of polynomials still work for this new formula at ?    "
},
{
  "id": "ex-two-factor-rational",
  "level": "2",
  "url": "activity-rational-sign-behavior.html#ex-two-factor-rational",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: One Root, One Discontinuity.",
  "body": " Section 2: One Root, One Discontinuity   Open the second Desmos page below. It graphs , with separate sliders for and .    QR code linking to the Desmos graph for Section 2.          Try at least three combinations of and , including at least one even and one odd value for each. For each one, write your formula next to the number line, then mark and and label the sign of in each interval.    A blank number line with arrows on both ends, with the label $f(x) = $ to its right and blank space to write in the chosen formula.       A blank number line with arrows on both ends, with the label $f(x) = $ to its right and blank space to write in the chosen formula.       A blank number line with arrows on both ends, with the label $f(x) = $ to its right and blank space to write in the chosen formula.       A blank number line with arrows on both ends, with the label $f(x) = $ to its right and blank space to write in the chosen formula.         Does changing ever affect whether the graph crosses or touches at ? Does changing ever affect whether the sign changes at the discontinuity ? What does that tell you about numerator and denominator factors?    "
},
{
  "id": "ex-rational-challenge",
  "level": "2",
  "url": "activity-rational-sign-behavior.html#ex-rational-challenge",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Build the Diagram, Then Check.",
  "body": " Section 3: Build the Diagram, Then Check   Do not open Desmos yet. Consider      Mark all four boundary points on the number line below: the two roots and the two discontinuities. Determine the sign of in one interval, then use the odd\/even rule to fill in every other interval. Label each interval with a sign, and mark each discontinuity clearly so it isn't mistaken for a root.    A blank number line with arrows on both ends, for marking boundary points and signs by hand.         After your diagram above is complete, open the Desmos page below to check it. Replace the given formula with that needed for this problem and compare the graph to your prediction.    QR code linking to the Desmos graph for Section 3 (shared with Activity 05).           Where, if anywhere, did your diagram disagree with the graph? What did you fix?    "
},
{
  "id": "activity-solve-rational-inequality",
  "level": "1",
  "url": "activity-solve-rational-inequality.html",
  "type": "Worksheet",
  "number": "",
  "title": "Solving Rational Inequalities",
  "body": " Solving Rational Inequalities   You now know how to create a sign analysis summary of polynomials and rational expressions when they are written in factored form. This allows us to solve inequalities involving polynomials and rational expressions when they can be factored.    Section 1: A polynomial inequality   When an expression is already factored and simplified, we know how to create a sign analysis summary number line:   Find the root of each factor and mark it on a number line. These will be the end-points of our sign intervals.    Determine the sign inside each of the intervals. You can use test points with the expression for each interval or you can find one interval and then use even\/odd power analysis to get the rest.     Solving an inequality which is comparing an expression to zero is exactly the same as identifying positive and negative intervals, just with an added interpretation step.    is finding the set of values where the expression is positive .   is finding the set of values where the expression is positive and also any values where the expression equals zero .    Similar ideas apply to and , except we are looking at sets where the expression is negative .        Solve the inequality using the following steps.   Create the number line summary of the sign analysis for the expression.    Because the inequality involves , identify all of the values on the sign summary that make the expression negative . Since this is a strict inequality, the roots themselves are not included.    Write the set using interval notation.         Section 2: A polynomial inequality with three roots   Now try the same process on a polynomial with three distinct linear factors, this time using an or equals inequality.     Solve the inequality using the following steps.   Create the number line summary of the sign analysis for the expression.    Because the inequality involves , identify all of the values on the sign summary that make the expression positive or equal to zero. Since every factor is in the numerator, all three roots are included in the solution.    Write the set using interval notation.         Section 3: A rational inequality   A rational expression introduces a small complication: a factor in the denominator gives a vertical asymptote instead of a root. It still marks the end of a sign interval on the number line, but it is never part of the solution set, even when the inequality includes or equals .  It is essential that you pay attention to the difference between roots and vertical asymptotes (or other discontinuities) because the or equals part of an inequality only involves the roots, not the asymptotes.     Solve the inequality using the following steps.   Create the number line summary of the sign analysis for the expression.    Because the inequality involves , identify all of the values on the sign summary that make the expression positive or equal to zero.    Write the set using interval notation.         Solve the inequality . You already created the sign analysis summary for the same expression on the last problem. Only the interpretation is different.      Solve the inequality .     "
},
{
  "id": "ex-polynomial-inequality-repeated-root",
  "level": "2",
  "url": "activity-solve-rational-inequality.html#ex-polynomial-inequality-repeated-root",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: A polynomial inequality.",
  "body": " Section 1: A polynomial inequality   When an expression is already factored and simplified, we know how to create a sign analysis summary number line:   Find the root of each factor and mark it on a number line. These will be the end-points of our sign intervals.    Determine the sign inside each of the intervals. You can use test points with the expression for each interval or you can find one interval and then use even\/odd power analysis to get the rest.     Solving an inequality which is comparing an expression to zero is exactly the same as identifying positive and negative intervals, just with an added interpretation step.    is finding the set of values where the expression is positive .   is finding the set of values where the expression is positive and also any values where the expression equals zero .    Similar ideas apply to and , except we are looking at sets where the expression is negative .        Solve the inequality using the following steps.   Create the number line summary of the sign analysis for the expression.    Because the inequality involves , identify all of the values on the sign summary that make the expression negative . Since this is a strict inequality, the roots themselves are not included.    Write the set using interval notation.       "
},
{
  "id": "ex-polynomial-inequality-three-roots",
  "level": "2",
  "url": "activity-solve-rational-inequality.html#ex-polynomial-inequality-three-roots",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: A polynomial inequality with three roots.",
  "body": " Section 2: A polynomial inequality with three roots   Now try the same process on a polynomial with three distinct linear factors, this time using an or equals inequality.     Solve the inequality using the following steps.   Create the number line summary of the sign analysis for the expression.    Because the inequality involves , identify all of the values on the sign summary that make the expression positive or equal to zero. Since every factor is in the numerator, all three roots are included in the solution.    Write the set using interval notation.       "
},
{
  "id": "ex-rational-inequality-simple",
  "level": "2",
  "url": "activity-solve-rational-inequality.html#ex-rational-inequality-simple",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: A rational inequality.",
  "body": " Section 3: A rational inequality   A rational expression introduces a small complication: a factor in the denominator gives a vertical asymptote instead of a root. It still marks the end of a sign interval on the number line, but it is never part of the solution set, even when the inequality includes or equals .  It is essential that you pay attention to the difference between roots and vertical asymptotes (or other discontinuities) because the or equals part of an inequality only involves the roots, not the asymptotes.     Solve the inequality using the following steps.   Create the number line summary of the sign analysis for the expression.    Because the inequality involves , identify all of the values on the sign summary that make the expression positive or equal to zero.    Write the set using interval notation.         Solve the inequality . You already created the sign analysis summary for the same expression on the last problem. Only the interpretation is different.      Solve the inequality .    "
},
{
  "id": "activity-function-notation",
  "level": "1",
  "url": "activity-function-notation.html",
  "type": "Worksheet",
  "number": "",
  "title": "Function Notation: Graphs, Tables, and Formulas",
  "body": " Function Notation: Graphs, Tables, and Formulas   Today's activity is about function notation : the name of a function , followed by a specific input value in parentheses. It is tempting to read this the way parentheses next to a letter in algebra usually imply multiplication, \" times .\" That is not what is happening here. is a single symbol. All by itself, it names one number: the output that the function produces when the input is . Instead we read, \" of \" or \"the value of at .\"  You will meet functions described three different ways today: as a graph, as a table, and as a formula. You will practice reading the same way no matter which description you're given.    Section 1: Reading Values from a Graph   Every time you evaluate a function, think of it like a card representing a value: the front reads something like , and the back reads whatever number that turns out to be. Evaluating a function is flipping the card over . The front and the back are two views of the very same value and are interchangeable.  Here is the graph of a function .   The graph of   A piecewise graph with three pieces. A rising line segment runs from a closed point at (-4,1) up to an open point at (-2,3). A upward-curving parabola arc runs from a closed point at (-2,4) to a closed point at (1,1), with an open point (a hole) at (-0.5, 0.25) where the curve is interrupted. A falling line segment runs from an open point at (1,3) down to a closed point at (4,0).     A filled-in point is part of the graph of ; an open point is not part of the graph, but illustrates that the curve would reach it if it were closed. Most -values on this graph don't have any special point marked at all and are just read off where the curve passes through.     Find . Make a card for it.      Find . Make a card for it.      Find . Make a card for it. (If you don't think this has a value, say so on the back of the card, and be ready to explain why.)      Find . Make a card for it.      Section 2: Reading Values from a Table, and Combining Values   Here is a table for a second function, . To find , look through the top row for the input value , then read the number underneath it.     -3  -1  0  2  3  4     5  2  -1  0  4  1    Making a card for a value read from a table works exactly the same way as it did for the graph. The input value is found in the row. The value of the function (back of the card) is found in the row.  Some expressions below use more than one function evaluation. In those cases, make a card for each evaluation first. Then use the compound expression starting with the function side up and then flip each card over. Use the new representation showing the values to complete the arithmetic.     Find the value of . Make a card for and use your earlier card for , then multiply the two numbers on their backs.      Find the value of . Make a card for first.      Section 3: Formulas as Evaluation Rules   A formula is a third way to describe a function. Instead of reading a picture or a table, you calculate the number on the back using a rule described by the formula. Although a formula is usually given using a variable like  , it can help to write the rule with a box in place of the input, like this: Whatever number goes inside the box in the parentheses of , that same number must go in every box on the other side with the rule.  This is a piecewise formula: has two different rules, and each rule is associated with a different interval described by an inequality. Which one you use depends on where the input falls. To evaluate , first decide which condition satisfies ( or ) and only then fill that rule's formula box with everywhere it appears.     Find . Make a card for it.      Find . Make a card for it.      Find . Make a card for it. Which rule did you use, and why?      Section 4: Putting It Together   You now have three functions on the table: from its graph, from its table, and from its piecewise formula. They're all the same kind of object. Each one hands you a single output value for a given input. Make a card for every evaluation before combining values.     Find the value of .      Find the value of .     "
},
{
  "id": "ex-function-notation-graph",
  "level": "2",
  "url": "activity-function-notation.html#ex-function-notation-graph",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Reading Values from a Graph.",
  "body": " Section 1: Reading Values from a Graph   Every time you evaluate a function, think of it like a card representing a value: the front reads something like , and the back reads whatever number that turns out to be. Evaluating a function is flipping the card over . The front and the back are two views of the very same value and are interchangeable.  Here is the graph of a function .   The graph of   A piecewise graph with three pieces. A rising line segment runs from a closed point at (-4,1) up to an open point at (-2,3). A upward-curving parabola arc runs from a closed point at (-2,4) to a closed point at (1,1), with an open point (a hole) at (-0.5, 0.25) where the curve is interrupted. A falling line segment runs from an open point at (1,3) down to a closed point at (4,0).     A filled-in point is part of the graph of ; an open point is not part of the graph, but illustrates that the curve would reach it if it were closed. Most -values on this graph don't have any special point marked at all and are just read off where the curve passes through.     Find . Make a card for it.      Find . Make a card for it.      Find . Make a card for it. (If you don't think this has a value, say so on the back of the card, and be ready to explain why.)      Find . Make a card for it.    "
},
{
  "id": "ex-function-notation-table",
  "level": "2",
  "url": "activity-function-notation.html#ex-function-notation-table",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Reading Values from a Table, and Combining Values.",
  "body": " Section 2: Reading Values from a Table, and Combining Values   Here is a table for a second function, . To find , look through the top row for the input value , then read the number underneath it.     -3  -1  0  2  3  4     5  2  -1  0  4  1    Making a card for a value read from a table works exactly the same way as it did for the graph. The input value is found in the row. The value of the function (back of the card) is found in the row.  Some expressions below use more than one function evaluation. In those cases, make a card for each evaluation first. Then use the compound expression starting with the function side up and then flip each card over. Use the new representation showing the values to complete the arithmetic.     Find the value of . Make a card for and use your earlier card for , then multiply the two numbers on their backs.      Find the value of . Make a card for first.    "
},
{
  "id": "ex-function-notation-formula",
  "level": "2",
  "url": "activity-function-notation.html#ex-function-notation-formula",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Formulas as Evaluation Rules.",
  "body": " Section 3: Formulas as Evaluation Rules   A formula is a third way to describe a function. Instead of reading a picture or a table, you calculate the number on the back using a rule described by the formula. Although a formula is usually given using a variable like  , it can help to write the rule with a box in place of the input, like this: Whatever number goes inside the box in the parentheses of , that same number must go in every box on the other side with the rule.  This is a piecewise formula: has two different rules, and each rule is associated with a different interval described by an inequality. Which one you use depends on where the input falls. To evaluate , first decide which condition satisfies ( or ) and only then fill that rule's formula box with everywhere it appears.     Find . Make a card for it.      Find . Make a card for it.      Find . Make a card for it. Which rule did you use, and why?    "
},
{
  "id": "ex-function-notation-together",
  "level": "2",
  "url": "activity-function-notation.html#ex-function-notation-together",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Putting It Together.",
  "body": " Section 4: Putting It Together   You now have three functions on the table: from its graph, from its table, and from its piecewise formula. They're all the same kind of object. Each one hands you a single output value for a given input. Make a card for every evaluation before combining values.     Find the value of .      Find the value of .    "
},
{
  "id": "activity-function-domain",
  "level": "1",
  "url": "activity-function-domain.html",
  "type": "Worksheet",
  "number": "",
  "title": "Domain of a Function",
  "body": " Domain of a Function   A function is a rule for creating a single, unique output for each input value. But a rule does not automatically make sense for every possible input. The domain of a function is the set of input values for which the rule actually produces an output.  Today you will find the domain of a function three ways: by reading a graph carefully, by noticing which algebraic operations can fail to produce a real number, and by combining more than one restriction into a single set. Along the way, you will also spend a few minutes making reviewing how to evaluate a piecewise formula.    Section 1: Warm-Up: Evaluating a Piecewise Formula   Recall the piecewise function from last class, Evaluating always starts the same way. Decide which condition the input satisfies, and only then substitute into that piece's formula.     Find .      Find . Which rule did you use, and why?      Find .      Recall the graph of from last class. At , there was an open point at and a separate closed point at . Explain how deciding which of those two points actually belongs to is the same kind of decision as deciding which piece of to use when evaluating . What do you check first in each case?      Section 2: Domain from a Graph   Here is the graph of a function .   The graph of   A graph shown for x between -5 and 5, with a dashed vertical line at x = -2. To the left of the dashed line, a decreasing curve runs from about (-5, -0.33) down to (-2.2, -5), dropping toward negative infinity as it nears the dashed line. To the right of the dashed line, a decreasing curve starts very high near (-1.8, 5) and continues down through an open point (a hole) at (2, 0.25), ending near (5, 0.14). The curve continues in the same pattern beyond the edges of this window.     The dashed vertical line at is not part of the graph of . It is only a visual marker showing where the curve is undefined: as gets closer to , the two branches shoot off toward positive or negative infinity, so there is no single point to plot there at all. Compare that to the open circle at : at there is a specific value the curve would reach, , but it has been deliberately left out; it's a hole . The graph is only drawn for between and ; it continues in the same way beyond that window on either side.     State the domain of using interval notation.      The dashed line at and the open circle at both mark values excluded from the domain of , but they are drawn differently. Explain what is different about what's happening at each location.      Section 3: Domain from a Formula: Division by Zero   You have already seen that a root of a denominator factor corresponds to a vertical asymptote. That is often true, but not always: if the same factor also appears in the numerator and cancels, that root shows up as a hole instead. Either way, the input is excluded from the domain, since the original, unsimplified formula is not defined there.  We find these restrictions by solving an equation: set the denominator equal to zero and solve for .     Find the domain of .      Find the domain of . You will need to factor the denominator first.      Consider .    Find the domain of directly from this original form, before simplifying anything.    Now cancel the common factor to get . A student looks at this simplified form and says the domain only needs to exclude . Explain what went wrong.    Which of the two excluded -values would appear as a hole in the graph of , and which would appear as a vertical asymptote?        Section 4: Domain from a Formula: Square Roots   A square root only produces a real number when the expression underneath it is not negative. Finding this restriction means solving an inequality, so remember that multiplying or dividing both sides by a negative number flips the inequality's direction.     Find the domain of .  The input of the square root is the formula . Create and then solve an inequality that this formula is positive or zero.      Find the domain of . What inequality is needed this time?      Section 5: Combining Restrictions   Some formulas have more than one restriction at once. To find the domain of a function like this, find the set of -values allowed by each restriction separately, in interval notation. The domain of the whole function is the set of -values that satisfy every restriction at the same time: the intersection of those sets.  (Equivalently, you could collect every -value that causes a problem for any restriction, take the union of those bad sets, and then find its complement. Either method gives the same answer.) This is the same interval intersection and union work from earlier this term, just applied to domain restrictions instead of solved inequalities.     Consider .    Write the set of -values allowed by the square root alone, in interval notation.    Write the set of -values allowed by avoiding division by zero alone.    Combine these to find the domain of , using interval notation.        Section 6: Challenge (Optional)   If your group has extra time, try this problem. It combines everything from today: sign analysis for a square root restriction, and solving an equation, this time by isolating a square root and squaring both sides, for a division restriction.     Find the domain of .     "
},
{
  "id": "activity-function-domain-2-1",
  "level": "2",
  "url": "activity-function-domain.html#activity-function-domain-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "domain "
},
{
  "id": "ex-function-domain-warmup",
  "level": "2",
  "url": "activity-function-domain.html#ex-function-domain-warmup",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Warm-Up: Evaluating a Piecewise Formula.",
  "body": " Section 1: Warm-Up: Evaluating a Piecewise Formula   Recall the piecewise function from last class, Evaluating always starts the same way. Decide which condition the input satisfies, and only then substitute into that piece's formula.     Find .      Find . Which rule did you use, and why?      Find .      Recall the graph of from last class. At , there was an open point at and a separate closed point at . Explain how deciding which of those two points actually belongs to is the same kind of decision as deciding which piece of to use when evaluating . What do you check first in each case?    "
},
{
  "id": "ex-function-domain-graph",
  "level": "2",
  "url": "activity-function-domain.html#ex-function-domain-graph",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Domain from a Graph.",
  "body": " Section 2: Domain from a Graph   Here is the graph of a function .   The graph of   A graph shown for x between -5 and 5, with a dashed vertical line at x = -2. To the left of the dashed line, a decreasing curve runs from about (-5, -0.33) down to (-2.2, -5), dropping toward negative infinity as it nears the dashed line. To the right of the dashed line, a decreasing curve starts very high near (-1.8, 5) and continues down through an open point (a hole) at (2, 0.25), ending near (5, 0.14). The curve continues in the same pattern beyond the edges of this window.     The dashed vertical line at is not part of the graph of . It is only a visual marker showing where the curve is undefined: as gets closer to , the two branches shoot off toward positive or negative infinity, so there is no single point to plot there at all. Compare that to the open circle at : at there is a specific value the curve would reach, , but it has been deliberately left out; it's a hole . The graph is only drawn for between and ; it continues in the same way beyond that window on either side.     State the domain of using interval notation.      The dashed line at and the open circle at both mark values excluded from the domain of , but they are drawn differently. Explain what is different about what's happening at each location.    "
},
{
  "id": "ex-function-domain-rational",
  "level": "2",
  "url": "activity-function-domain.html#ex-function-domain-rational",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Domain from a Formula: Division by Zero.",
  "body": " Section 3: Domain from a Formula: Division by Zero   You have already seen that a root of a denominator factor corresponds to a vertical asymptote. That is often true, but not always: if the same factor also appears in the numerator and cancels, that root shows up as a hole instead. Either way, the input is excluded from the domain, since the original, unsimplified formula is not defined there.  We find these restrictions by solving an equation: set the denominator equal to zero and solve for .     Find the domain of .      Find the domain of . You will need to factor the denominator first.      Consider .    Find the domain of directly from this original form, before simplifying anything.    Now cancel the common factor to get . A student looks at this simplified form and says the domain only needs to exclude . Explain what went wrong.    Which of the two excluded -values would appear as a hole in the graph of , and which would appear as a vertical asymptote?      "
},
{
  "id": "ex-function-domain-sqrt",
  "level": "2",
  "url": "activity-function-domain.html#ex-function-domain-sqrt",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Domain from a Formula: Square Roots.",
  "body": " Section 4: Domain from a Formula: Square Roots   A square root only produces a real number when the expression underneath it is not negative. Finding this restriction means solving an inequality, so remember that multiplying or dividing both sides by a negative number flips the inequality's direction.     Find the domain of .  The input of the square root is the formula . Create and then solve an inequality that this formula is positive or zero.      Find the domain of . What inequality is needed this time?    "
},
{
  "id": "ex-function-domain-combine",
  "level": "2",
  "url": "activity-function-domain.html#ex-function-domain-combine",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "Section 5: Combining Restrictions.",
  "body": " Section 5: Combining Restrictions   Some formulas have more than one restriction at once. To find the domain of a function like this, find the set of -values allowed by each restriction separately, in interval notation. The domain of the whole function is the set of -values that satisfy every restriction at the same time: the intersection of those sets.  (Equivalently, you could collect every -value that causes a problem for any restriction, take the union of those bad sets, and then find its complement. Either method gives the same answer.) This is the same interval intersection and union work from earlier this term, just applied to domain restrictions instead of solved inequalities.     Consider .    Write the set of -values allowed by the square root alone, in interval notation.    Write the set of -values allowed by avoiding division by zero alone.    Combine these to find the domain of , using interval notation.      "
},
{
  "id": "ex-function-domain-stretch",
  "level": "2",
  "url": "activity-function-domain.html#ex-function-domain-stretch",
  "type": "Worksheet Exercise",
  "number": "6",
  "title": "Section 6: Challenge (Optional).",
  "body": " Section 6: Challenge (Optional)   If your group has extra time, try this problem. It combines everything from today: sign analysis for a square root restriction, and solving an equation, this time by isolating a square root and squaring both sides, for a division restriction.     Find the domain of .    "
},
{
  "id": "activity-function-composition",
  "level": "1",
  "url": "activity-function-composition.html",
  "type": "Worksheet",
  "number": "",
  "title": "Composition of Functions",
  "body": " Composition of Functions   Many of the functions we will work with are actually assembled out of simpler functions. Today's activity is about one particular way of combining two functions called function composition : feeding the entire output of one function into another function as its input. You will practice this skill in both directions. First, building a new expression by putting one function as the input in another. Second, looking at an already-built formula and figuring out which two functions are the inside and outside functions.    Section 1: Evaluating a Function at an Expression   Recall that a formula for a function is a rule, and it can help to picture that rule with a box standing in for the input, the way you did with the piecewise function in an earlier activity. So far, we have focused on putting specific numbers in the box for evaluation. Nothing about the rule actually requires a number. The input can be any expression at all, including one that still has a variable, including , in it. Whatever goes in the box on the left has to go in every copy of the box on the right, expression and all.     Let . Find .      Using the same , find . Expand and simplify and compare it to your original answer.      Let . Find .      Let . Find . Expand the denominator and simplify if you can and compare it to your original answer.      Section 2: Two Orders, Two Different Functions   What you just did in every task above followed the same pattern. You had a function , and instead of putting a number in its box, you put an entire second expression in it. That second expression is itself a function of . For instance, in the second task, the expression you substituted was , and you were really computing .  Building a new function this way, by using the output of one function as the input to another, is called composition . Combining functions in this way can be represented by writing a small circle as an operation on the function names, and read aloud as f composed with g of x or f of g of x . To evaluate , work from the inside out and from right to left: first apply , then feed that result into .  Notice that and are built in opposite orders, and there is no reason to expect them to come out the same. The rest of this section asks you to check that directly.       Let and , the same two functions from Section 1. Write .    Compare it to what you found for earlier. Are they the same expression?          Using the same and , find and simplify it.    Compare to from the previous task. Are they the same function?          Let and . Find .    Find .    Are and the same expression? Explain how you can tell just by looking at them, without simplifying further.          Let and . Evaluate .    Evaluate .    Which order gives the larger value?        Section 3: Deconstructing a Composition   Now reverse direction. Suppose you are handed a formula that was already built by composition, and you need to identify the two functions involved. For example, . Ask yourself: what is the very last operation applied, the one wrapped around everything else? Here it is the square root. That outermost operation identifies the outer function , . The inner function will be the formula inside the box, . Altogether, .  A useful check: pick the innermost expression involving that is enclosed by something else. That expression is . Replacing that whole enclosed piece with a single box should leave you looking at the outer function's rule.       Let . Identify the inner function and the outer function .    Write using circle notation.          Let . Identify the inner function and the outer function . (The outer function is the rule divided by the box .)    Write using circle notation.        Let . Identify the inner function and the outer function , and write using circle notation.        Let and . Write out and as fully expanded formulas.    Are they equal? What does that tell you about starting from and trying to identify the inner and outer functions: could there be more than one reasonable answer if the two composed formulas happened to match?        Section 4: Mixed Practice   These tasks mix all three skills from today: evaluating a function at an expression, building a composition from two named functions, and taking an already-built formula apart into its inner and outer pieces.       Let and . Write as a single formula.    Now imagine you had only been handed that formula, with no or mentioned. Identify its inner and outer functions. Do you recover the same and you started with?        Let . Identify the inner function and the outer function , and write using circle notation.        Let and . Evaluate .    Evaluate .    Once more, are the two orders giving you the same value?        Section 5: Challenge (Optional)   A formula can be built from more than two functions stacked together. Nothing about your strategy changes: look for the very last operation applied, peel it off as the outer function, and repeat on whatever is left.       Let . This formula is built from three simple functions, one of which is the inner function you already found for in Section 3. Identify all three simple functions involved.    List the three functions in the order they are actually applied to , from first to last.       "
},
{
  "id": "activity-function-composition-2-1",
  "level": "2",
  "url": "activity-function-composition.html#activity-function-composition-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "function composition "
},
{
  "id": "ex-composition-eval",
  "level": "2",
  "url": "activity-function-composition.html#ex-composition-eval",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Evaluating a Function at an Expression.",
  "body": " Section 1: Evaluating a Function at an Expression   Recall that a formula for a function is a rule, and it can help to picture that rule with a box standing in for the input, the way you did with the piecewise function in an earlier activity. So far, we have focused on putting specific numbers in the box for evaluation. Nothing about the rule actually requires a number. The input can be any expression at all, including one that still has a variable, including , in it. Whatever goes in the box on the left has to go in every copy of the box on the right, expression and all.     Let . Find .      Using the same , find . Expand and simplify and compare it to your original answer.      Let . Find .      Let . Find . Expand the denominator and simplify if you can and compare it to your original answer.    "
},
{
  "id": "ex-composition-naming",
  "level": "2",
  "url": "activity-function-composition.html#ex-composition-naming",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Two Orders, Two Different Functions.",
  "body": " Section 2: Two Orders, Two Different Functions   What you just did in every task above followed the same pattern. You had a function , and instead of putting a number in its box, you put an entire second expression in it. That second expression is itself a function of . For instance, in the second task, the expression you substituted was , and you were really computing .  Building a new function this way, by using the output of one function as the input to another, is called composition . Combining functions in this way can be represented by writing a small circle as an operation on the function names, and read aloud as f composed with g of x or f of g of x . To evaluate , work from the inside out and from right to left: first apply , then feed that result into .  Notice that and are built in opposite orders, and there is no reason to expect them to come out the same. The rest of this section asks you to check that directly.       Let and , the same two functions from Section 1. Write .    Compare it to what you found for earlier. Are they the same expression?          Using the same and , find and simplify it.    Compare to from the previous task. Are they the same function?          Let and . Find .    Find .    Are and the same expression? Explain how you can tell just by looking at them, without simplifying further.          Let and . Evaluate .    Evaluate .    Which order gives the larger value?      "
},
{
  "id": "ex-composition-decompose",
  "level": "2",
  "url": "activity-function-composition.html#ex-composition-decompose",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Deconstructing a Composition.",
  "body": " Section 3: Deconstructing a Composition   Now reverse direction. Suppose you are handed a formula that was already built by composition, and you need to identify the two functions involved. For example, . Ask yourself: what is the very last operation applied, the one wrapped around everything else? Here it is the square root. That outermost operation identifies the outer function , . The inner function will be the formula inside the box, . Altogether, .  A useful check: pick the innermost expression involving that is enclosed by something else. That expression is . Replacing that whole enclosed piece with a single box should leave you looking at the outer function's rule.       Let . Identify the inner function and the outer function .    Write using circle notation.          Let . Identify the inner function and the outer function . (The outer function is the rule divided by the box .)    Write using circle notation.        Let . Identify the inner function and the outer function , and write using circle notation.        Let and . Write out and as fully expanded formulas.    Are they equal? What does that tell you about starting from and trying to identify the inner and outer functions: could there be more than one reasonable answer if the two composed formulas happened to match?      "
},
{
  "id": "ex-composition-mixed",
  "level": "2",
  "url": "activity-function-composition.html#ex-composition-mixed",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Mixed Practice.",
  "body": " Section 4: Mixed Practice   These tasks mix all three skills from today: evaluating a function at an expression, building a composition from two named functions, and taking an already-built formula apart into its inner and outer pieces.       Let and . Write as a single formula.    Now imagine you had only been handed that formula, with no or mentioned. Identify its inner and outer functions. Do you recover the same and you started with?        Let . Identify the inner function and the outer function , and write using circle notation.        Let and . Evaluate .    Evaluate .    Once more, are the two orders giving you the same value?      "
},
{
  "id": "ex-composition-challenge",
  "level": "2",
  "url": "activity-function-composition.html#ex-composition-challenge",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "Section 5: Challenge (Optional).",
  "body": " Section 5: Challenge (Optional)   A formula can be built from more than two functions stacked together. Nothing about your strategy changes: look for the very last operation applied, peel it off as the outer function, and repeat on whatever is left.       Let . This formula is built from three simple functions, one of which is the inner function you already found for in Section 3. Identify all three simple functions involved.    List the three functions in the order they are actually applied to , from first to last.      "
},
{
  "id": "activity-function-deconstruction",
  "level": "1",
  "url": "activity-function-deconstruction.html",
  "type": "Worksheet",
  "number": "",
  "title": "Sum, Difference, Product, Quotient, or Composition?",
  "body": " Sum, Difference, Product, Quotient, or Composition?   A formula for a function is usually built by combining smaller formulas. Sometimes two formulas are joined by an arithmetic operation: added, subtracted, multiplied, or divided. Other times, as in the last activity, one formula is fed as the input to another, which is called composition. Today's activity is about telling these two situations apart just by looking at a formula's last operation, and about naming the four arithmetic cases individually rather than lumping them together. The reason to be this precise now: each of these five ways of combining formulas, the four arithmetic ones and composition, will eventually get its own rule for finding derivatives. Learning to recognize which one you are looking at is learning which rule you will reach for later.    Section 1: Two Formulas, One Operation   Whenever a formula's last operation is addition, subtraction, multiplication, or division, that operation is combining exactly two smaller formulas. Each of the two formulas being combined is called an operand . The four cases even get their own names: a sum (addition), a difference (subtraction), a product (multiplication), and a quotient (division).  Recall from the last activity that a composition is different: the last operation there is a single outer action applied to just one operand, not two. Counting how many operands the last operation actually sees is the whole question for today.     Let . What is the last operation performed? Identify its two operands, and name the operation (sum, difference, product, or quotient).      Let . What is the last operation performed? Identify its two operands, and name it.      Let . What is the last operation performed? Identify its two operands, and name it.      Let . Does the last operation here see two operands, the way it did in the three formulas above? If not, how many, and what do you call this kind of combination? Identify the outer function and the operand it acts on.      Section 2: When One Piece Is Already a Composition   An operand does not have to be a simple formula. It can itself be a composition. That possibility is exactly what makes a formula like easy to misread. It is tempting to see the power on the outside and call the whole thing a composition. Before working it out, commit to a guess.       Let . Before doing anything else: is the whole formula a composition, or an arithmetic combination? Write down your guess.    Now identify the last operation performed on the whole formula, and its two operands.    Look at the second operand by itself, apart from the rest of the formula. Is it an arithmetic combination or a composition? If it is a composition, identify its outer function and the operand inside.    Was your guess in part (a) right? If not, where did it go wrong?          Let . Identify the last operation performed on the whole formula, and its two operands.    Look at each operand separately. Is it a composition? If so, identify its outer function and inner operand.        Section 3: Naming the Procedure   Put the last two sections together into one procedure you can run on any formula. Look at the last operation performed.    If it is addition, subtraction, multiplication, or division, it has exactly two operands. Name it: a sum, difference, product, or quotient.    Otherwise, it is a single outer action on exactly one operand: a composition. Name the outer function.    Then repeat the same question on every operand you just found, and keep going until each piece left over is just or a constant. This works no matter how many layers deep a formula goes.     Let . Run the full procedure: identify the last operation and both operands, then decide whether each operand needs to be broken down further.      Let . Run the full procedure: identify the last operation and both operands, then decide whether each operand needs to be broken down further.      Section 4: Division in Disguise   Division deserves one more look. Recall from an earlier activity that dividing by an expression is the same as multiplying by its reciprocal, which is the same as raising that expression to the power . That matters here because a quotient is only genuinely an arithmetic combination of two operands when shows up independently on both sides of the division bar. If only appears on one side, the other side is just a constant, and the whole thing is really one operand run through an outer action, not two operands being divided.       Let . Does appear independently on both sides of the division? Is this a genuine quotient, with two operands, or a disguised composition?    If it is a quotient, name its two operands.          Let . Does appear on both sides here?    Rewrite using a negative power instead of a division bar. What is the outer function, and what is the one operand it acts on?        Let . Even though appears in the denominator here too, check the numerator carefully. Is this a genuine quotient or a disguised composition? Explain using the test from this section.      Let . Run the full procedure from Section 3 on this formula, using the division test from this section wherever it applies, until every remaining piece is just or a constant.     "
},
{
  "id": "ex-deconstruction-two-operand",
  "level": "2",
  "url": "activity-function-deconstruction.html#ex-deconstruction-two-operand",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Two Formulas, One Operation.",
  "body": " Section 1: Two Formulas, One Operation   Whenever a formula's last operation is addition, subtraction, multiplication, or division, that operation is combining exactly two smaller formulas. Each of the two formulas being combined is called an operand . The four cases even get their own names: a sum (addition), a difference (subtraction), a product (multiplication), and a quotient (division).  Recall from the last activity that a composition is different: the last operation there is a single outer action applied to just one operand, not two. Counting how many operands the last operation actually sees is the whole question for today.     Let . What is the last operation performed? Identify its two operands, and name the operation (sum, difference, product, or quotient).      Let . What is the last operation performed? Identify its two operands, and name it.      Let . What is the last operation performed? Identify its two operands, and name it.      Let . Does the last operation here see two operands, the way it did in the three formulas above? If not, how many, and what do you call this kind of combination? Identify the outer function and the operand it acts on.    "
},
{
  "id": "ex-deconstruction-wrinkle",
  "level": "2",
  "url": "activity-function-deconstruction.html#ex-deconstruction-wrinkle",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: When One Piece Is Already a Composition.",
  "body": " Section 2: When One Piece Is Already a Composition   An operand does not have to be a simple formula. It can itself be a composition. That possibility is exactly what makes a formula like easy to misread. It is tempting to see the power on the outside and call the whole thing a composition. Before working it out, commit to a guess.       Let . Before doing anything else: is the whole formula a composition, or an arithmetic combination? Write down your guess.    Now identify the last operation performed on the whole formula, and its two operands.    Look at the second operand by itself, apart from the rest of the formula. Is it an arithmetic combination or a composition? If it is a composition, identify its outer function and the operand inside.    Was your guess in part (a) right? If not, where did it go wrong?          Let . Identify the last operation performed on the whole formula, and its two operands.    Look at each operand separately. Is it a composition? If so, identify its outer function and inner operand.      "
},
{
  "id": "ex-deconstruction-naming",
  "level": "2",
  "url": "activity-function-deconstruction.html#ex-deconstruction-naming",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Naming the Procedure.",
  "body": " Section 3: Naming the Procedure   Put the last two sections together into one procedure you can run on any formula. Look at the last operation performed.    If it is addition, subtraction, multiplication, or division, it has exactly two operands. Name it: a sum, difference, product, or quotient.    Otherwise, it is a single outer action on exactly one operand: a composition. Name the outer function.    Then repeat the same question on every operand you just found, and keep going until each piece left over is just or a constant. This works no matter how many layers deep a formula goes.     Let . Run the full procedure: identify the last operation and both operands, then decide whether each operand needs to be broken down further.      Let . Run the full procedure: identify the last operation and both operands, then decide whether each operand needs to be broken down further.    "
},
{
  "id": "ex-deconstruction-division",
  "level": "2",
  "url": "activity-function-deconstruction.html#ex-deconstruction-division",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Division in Disguise.",
  "body": " Section 4: Division in Disguise   Division deserves one more look. Recall from an earlier activity that dividing by an expression is the same as multiplying by its reciprocal, which is the same as raising that expression to the power . That matters here because a quotient is only genuinely an arithmetic combination of two operands when shows up independently on both sides of the division bar. If only appears on one side, the other side is just a constant, and the whole thing is really one operand run through an outer action, not two operands being divided.       Let . Does appear independently on both sides of the division? Is this a genuine quotient, with two operands, or a disguised composition?    If it is a quotient, name its two operands.          Let . Does appear on both sides here?    Rewrite using a negative power instead of a division bar. What is the outer function, and what is the one operand it acts on?        Let . Even though appears in the denominator here too, check the numerator carefully. Is this a genuine quotient or a disguised composition? Explain using the test from this section.      Let . Run the full procedure from Section 3 on this formula, using the division test from this section wherever it applies, until every remaining piece is just or a constant.    "
},
{
  "id": "activity-inverse-functions",
  "level": "1",
  "url": "activity-inverse-functions.html",
  "type": "Worksheet",
  "number": "",
  "title": "Inverse Functions",
  "body": " Inverse Functions   A formula such as is a method that takes an input value and produces a single output value . Often we want to use the relationship in the other direction. If we know the value of , we want to find the corresponding value of . When there is only one possible answer , we can think of this as a new function , which we call the inverse function .  We use the language of mapping to keep track of which variable goes in and which comes out. Writing says that is the function that starts with and finds . Writing says that is the function that starts with and finds .    Section 1: Isolating variables to find inverse functions   For any equation involving two variables, if we can solve to isolate one variable (say ) with a formula of the other variable (say ) on the other side, then we have identified a function .  If we can also isolate that other variable ( ) with a formula of the first ( ) on the other side, then this identifies a function .  These two identified functions will be inverse functions.     Fahrenheit and Celsius temperatures are related linearly. Water freezes at and boils at .   Find the equation for . What does this function do?  Find the equation for . What does this function do?  What temperature in degrees Fahrenheit corresponds to a temperature of 24 degrees Celsius? What happens if you use the other function on the resulting Fahrenheit temperature?       Start with . Write and then isolate to discover .      Start with . Write and then isolate to discover .      Section 2: Composing a function with its inverse   Suppose and . Think about what the composition does to a temperature, and what does.     Make a prediction as a group. What do you expect to happen with and with ?      Test your prediction. Let with , and let with . Split your group into two pairs.   One pair creates and simplifies .  The other pair creates and simplifies .   Compare your results with the other pair.                Try another linear example. Let and . Again split into two pairs.   One pair creates and simplifies .  The other pair creates and simplifies .                 It also works with rational examples. Let and . Again split into two pairs.   One pair creates and simplifies .  The other pair creates and simplifies .                 Inverse function   For a given function , the function is the inverse function to if   for every in the domain of , and  for every in the domain of .      Section 3: Inverse functions and solving equations   What you observed is the defining property of inverse functions, as stated in the definition above.   Notation: We write as the name of the inverse function to . The is read as inverse . It is not a power or exponent, even though that is what it looks like. In particular, does not mean .  Inverse functions are a tool for solving equations. Suppose we have isolated an equation into the form , where is some formula and is a value. We may apply to both sides. Because , the function  cancels or unravels the action of , and we get . Then we continue solving for the variable.     Consider the equation . When we work with nonnegative numbers, the squaring function and the square root function are inverses of each other.   Use the method of isolation to solve for . Where did you use inverse functions?       Section 4: Solving with abstract functions   Let and be functions for which no formula is given. We only know that they are inverses of each other, so and . Use the inverse property to solve each equation for . Your answers will be expressed using or .                   "
},
{
  "id": "activity-inverse-functions-2-1",
  "level": "2",
  "url": "activity-inverse-functions.html#activity-inverse-functions-2-1",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "inverse function "
},
{
  "id": "activity-inverse-functions-2-2",
  "level": "2",
  "url": "activity-inverse-functions.html#activity-inverse-functions-2-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "mapping "
},
{
  "id": "ex-inverse-isolating",
  "level": "2",
  "url": "activity-inverse-functions.html#ex-inverse-isolating",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Isolating variables to find inverse functions.",
  "body": " Section 1: Isolating variables to find inverse functions   For any equation involving two variables, if we can solve to isolate one variable (say ) with a formula of the other variable (say ) on the other side, then we have identified a function .  If we can also isolate that other variable ( ) with a formula of the first ( ) on the other side, then this identifies a function .  These two identified functions will be inverse functions.     Fahrenheit and Celsius temperatures are related linearly. Water freezes at and boils at .   Find the equation for . What does this function do?  Find the equation for . What does this function do?  What temperature in degrees Fahrenheit corresponds to a temperature of 24 degrees Celsius? What happens if you use the other function on the resulting Fahrenheit temperature?       Start with . Write and then isolate to discover .      Start with . Write and then isolate to discover .    "
},
{
  "id": "ex-inverse-composing",
  "level": "2",
  "url": "activity-inverse-functions.html#ex-inverse-composing",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Composing a function with its inverse.",
  "body": " Section 2: Composing a function with its inverse   Suppose and . Think about what the composition does to a temperature, and what does.     Make a prediction as a group. What do you expect to happen with and with ?      Test your prediction. Let with , and let with . Split your group into two pairs.   One pair creates and simplifies .  The other pair creates and simplifies .   Compare your results with the other pair.                Try another linear example. Let and . Again split into two pairs.   One pair creates and simplifies .  The other pair creates and simplifies .                 It also works with rational examples. Let and . Again split into two pairs.   One pair creates and simplifies .  The other pair creates and simplifies .               "
},
{
  "id": "def-inverse-function",
  "level": "2",
  "url": "activity-inverse-functions.html#def-inverse-function",
  "type": "Definition",
  "number": "31",
  "title": "Inverse function.",
  "body": " Inverse function   For a given function , the function is the inverse function to if   for every in the domain of , and  for every in the domain of .    "
},
{
  "id": "ex-inverse-solving",
  "level": "2",
  "url": "activity-inverse-functions.html#ex-inverse-solving",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Inverse functions and solving equations.",
  "body": " Section 3: Inverse functions and solving equations   What you observed is the defining property of inverse functions, as stated in the definition above.   Notation: We write as the name of the inverse function to . The is read as inverse . It is not a power or exponent, even though that is what it looks like. In particular, does not mean .  Inverse functions are a tool for solving equations. Suppose we have isolated an equation into the form , where is some formula and is a value. We may apply to both sides. Because , the function  cancels or unravels the action of , and we get . Then we continue solving for the variable.     Consider the equation . When we work with nonnegative numbers, the squaring function and the square root function are inverses of each other.   Use the method of isolation to solve for . Where did you use inverse functions?     "
},
{
  "id": "ex-inverse-abstract",
  "level": "2",
  "url": "activity-inverse-functions.html#ex-inverse-abstract",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Solving with abstract functions.",
  "body": " Section 4: Solving with abstract functions   Let and be functions for which no formula is given. We only know that they are inverses of each other, so and . Use the inverse property to solve each equation for . Your answers will be expressed using or .                  "
},
{
  "id": "activity-function-behavior",
  "level": "1",
  "url": "activity-function-behavior.html",
  "type": "Worksheet",
  "number": "",
  "title": "Describing Function Behavior",
  "body": " Describing Function Behavior   When we look at the graph of a function, we usually notice its overall shape before we notice any particular point. Where does the graph go up? Where does it go down? Where does it turn around? Which way does it bend?  In this activity we introduce vocabulary that describes these features precisely. Much of calculus is about finding these features from a formula. For now, we practice reading them from graphs and building graphs that have them.    Section 1: Describing the shape of a graph   The following definitions give us a common language for talking about how a graph behaves.   Increasing and Decreasing  We say a function is increasing on a set to mean that for any two values and in , if then . (That is, the function goes up as the independent variable goes to the right.)  We say is decreasing on to mean that for any two values and in , if , then . (The function goes down as the independent variable goes to the right.)    Local Extreme Values  A function has a local maximum at means that for all in some (usually small) interval that contains .  It has a local minimum at means that for all in some interval containing .    Concavity  We say is concave up on a set to mean the slope of is increasing on . We say is concave down on to mean the slope is decreasing on .    Note: The slope will later be measured using the derivative in order to make the definition of concavity more precise. Visually, a function is concave up if the curve bends upward everywhere on the set. It is concave down if the curve bends downward on the set.   Inflection Points  A function has an inflection point at means that changes concavity at .   On an interval where a graph is increasing or decreasing, and also concave up or concave down, it has one of four basic shapes. Each shape can be pictured as one quarter of a circle.   The four basic shapes of a graph    Increasing and concave down   The upper left quarter of a circle. Reading left to right, the curve rises steeply at first and then levels off.      Decreasing and concave down   The upper right quarter of a circle. Reading left to right, the curve starts level and then falls more and more steeply.      Decreasing and concave up   The lower left quarter of a circle. Reading left to right, the curve falls steeply at first and then levels off.      Increasing and concave up   The lower right quarter of a circle. Reading left to right, the curve starts level and then rises more and more steeply.       For each graph below, describe the shape of the graph in complete sentences using this vocabulary. Your description should include:   the intervals where the function is increasing and the intervals where it is decreasing,  the intervals where the function is concave up and the intervals where it is concave down,  where the function has a local maximum or a local minimum, and  where the function has an inflection point.   A typical sentence might read is decreasing and concave up on the interval . When a change in behavior does not happen at a whole number, estimate its location from the graph.      The graph of   A smooth curve shown for x between -6 and 8 and y between -5 and 15. It enters at the bottom left, rises to a peak at (-2, about 8.2), falls through (1, 4), reaches a low point at (4, about -0.2), and then rises steeply, leaving the top of the window near x = 7.8.      Describe the shape of the graph of .       The graph of   A smooth W-shaped curve shown for x between -3 and 7 and y between 0 and 10. It enters at the top left, falls to a low point at (-1, 1), rises to a rounded peak at (2, about 5), falls to a second low point at (5, 1), and then rises, leaving the top of the window near x = 6.9.      Describe the shape of the graph of .       The graph of   A continuous curve shown for x between -4 and 8 and y between 0 and 8. It starts at (-4, 2) and bends upward as it rises to a sharp peak at (-1, 7). It then falls, bending upward, and levels off at (1, 4). It keeps falling, now bending downward, to a sharp low point at (3, 1). It rises, bending downward, and levels off at (5, 4). Finally it rises again, bending upward, to (8, 7).      Describe the shape of the graph of .      Section 2: Sketching a graph from its behavior   Now we reverse the process. Instead of reading behavior from a graph, we start with a description of the behavior and create a graph that has it.  Each description below is given by two number lines. The marked points on each number line are break points , where the behavior changes. The first number line shows where the function is increasing or decreasing. The second number line shows where the function is concave up or concave down. These charts look like the sign charts from our earlier activities. Later in the course, we will build charts like these using sign analysis.  For each description:   Sketch a graph of a function that has all of the behavior shown on both number lines.  Mark and label every local maximum, local minimum, and inflection point on your sketch.  State the -value where each one occurs.  Compare your sketch with the rest of your group. Are the sketches identical? Which features must every correct sketch share?       Two number lines. The first has a break point at 2: increasing to the left of 2 and decreasing to the right of 2. The second has a break point at 0: concave up to the left of 0 and concave down to the right of 0.          Two number lines. The first has break points at -4, 0, and 4: decreasing to the left of -4, increasing from -4 to 0, decreasing from 0 to 4, and increasing to the right of 4. The second has break points at -4 and 4: concave up to the left of -4, concave down from -4 to 4, and concave up to the right of 4.          Two number lines. The first has a break point at 0: decreasing to the left of 0 and increasing to the right of 0. The second has break points at -2 and 2: concave down to the left of -2, concave up from -2 to 2, and concave down to the right of 2.        "
},
{
  "id": "ex-behavior-describe",
  "level": "2",
  "url": "activity-function-behavior.html#ex-behavior-describe",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Describing the shape of a graph.",
  "body": " Section 1: Describing the shape of a graph   The following definitions give us a common language for talking about how a graph behaves.   Increasing and Decreasing  We say a function is increasing on a set to mean that for any two values and in , if then . (That is, the function goes up as the independent variable goes to the right.)  We say is decreasing on to mean that for any two values and in , if , then . (The function goes down as the independent variable goes to the right.)    Local Extreme Values  A function has a local maximum at means that for all in some (usually small) interval that contains .  It has a local minimum at means that for all in some interval containing .    Concavity  We say is concave up on a set to mean the slope of is increasing on . We say is concave down on to mean the slope is decreasing on .    Note: The slope will later be measured using the derivative in order to make the definition of concavity more precise. Visually, a function is concave up if the curve bends upward everywhere on the set. It is concave down if the curve bends downward on the set.   Inflection Points  A function has an inflection point at means that changes concavity at .   On an interval where a graph is increasing or decreasing, and also concave up or concave down, it has one of four basic shapes. Each shape can be pictured as one quarter of a circle.   The four basic shapes of a graph    Increasing and concave down   The upper left quarter of a circle. Reading left to right, the curve rises steeply at first and then levels off.      Decreasing and concave down   The upper right quarter of a circle. Reading left to right, the curve starts level and then falls more and more steeply.      Decreasing and concave up   The lower left quarter of a circle. Reading left to right, the curve falls steeply at first and then levels off.      Increasing and concave up   The lower right quarter of a circle. Reading left to right, the curve starts level and then rises more and more steeply.       For each graph below, describe the shape of the graph in complete sentences using this vocabulary. Your description should include:   the intervals where the function is increasing and the intervals where it is decreasing,  the intervals where the function is concave up and the intervals where it is concave down,  where the function has a local maximum or a local minimum, and  where the function has an inflection point.   A typical sentence might read is decreasing and concave up on the interval . When a change in behavior does not happen at a whole number, estimate its location from the graph.      The graph of   A smooth curve shown for x between -6 and 8 and y between -5 and 15. It enters at the bottom left, rises to a peak at (-2, about 8.2), falls through (1, 4), reaches a low point at (4, about -0.2), and then rises steeply, leaving the top of the window near x = 7.8.      Describe the shape of the graph of .       The graph of   A smooth W-shaped curve shown for x between -3 and 7 and y between 0 and 10. It enters at the top left, falls to a low point at (-1, 1), rises to a rounded peak at (2, about 5), falls to a second low point at (5, 1), and then rises, leaving the top of the window near x = 6.9.      Describe the shape of the graph of .       The graph of   A continuous curve shown for x between -4 and 8 and y between 0 and 8. It starts at (-4, 2) and bends upward as it rises to a sharp peak at (-1, 7). It then falls, bending upward, and levels off at (1, 4). It keeps falling, now bending downward, to a sharp low point at (3, 1). It rises, bending downward, and levels off at (5, 4). Finally it rises again, bending upward, to (8, 7).      Describe the shape of the graph of .    "
},
{
  "id": "ex-behavior-sketch",
  "level": "2",
  "url": "activity-function-behavior.html#ex-behavior-sketch",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Sketching a graph from its behavior.",
  "body": " Section 2: Sketching a graph from its behavior   Now we reverse the process. Instead of reading behavior from a graph, we start with a description of the behavior and create a graph that has it.  Each description below is given by two number lines. The marked points on each number line are break points , where the behavior changes. The first number line shows where the function is increasing or decreasing. The second number line shows where the function is concave up or concave down. These charts look like the sign charts from our earlier activities. Later in the course, we will build charts like these using sign analysis.  For each description:   Sketch a graph of a function that has all of the behavior shown on both number lines.  Mark and label every local maximum, local minimum, and inflection point on your sketch.  State the -value where each one occurs.  Compare your sketch with the rest of your group. Are the sketches identical? Which features must every correct sketch share?       Two number lines. The first has a break point at 2: increasing to the left of 2 and decreasing to the right of 2. The second has a break point at 0: concave up to the left of 0 and concave down to the right of 0.          Two number lines. The first has break points at -4, 0, and 4: decreasing to the left of -4, increasing from -4 to 0, decreasing from 0 to 4, and increasing to the right of 4. The second has break points at -4 and 4: concave up to the left of -4, concave down from -4 to 4, and concave up to the right of 4.          Two number lines. The first has a break point at 0: decreasing to the left of 0 and increasing to the right of 0. The second has break points at -2 and 2: concave down to the left of -2, concave up from -2 to 2, and concave down to the right of 2.       "
},
{
  "id": "activity-intuitive-limits",
  "level": "1",
  "url": "activity-intuitive-limits.html",
  "type": "Worksheet",
  "number": "",
  "title": "Introducing Limits and Continuity",
  "body": " Introducing Limits and Continuity   When we evaluate a function on a graph, always refers to the -value of the closed point at . Open points are not values of the function. But an open point still tells us something: it shows where the graph was headed as it approached that -value.  Today we introduce a way to talk about that open point, using the idea of a limit . We will use limits to describe how a graph behaves near a point, separately from what the function value is at that point, and to name the different ways a graph can fail to be connected.    Section 1: Left- and Right-Limits   Here is the same function whose graph we used when reading values from a graph.   The graph of   A piecewise graph with three pieces. A rising line segment runs from a closed point at (-4,1) up to an open point at (-2,3). A upward-curving parabola arc runs from a closed point at (-2,4) to a closed point at (1,1), with an open point (a hole) at (-0.5, 0.25) where the curve is interrupted. A falling line segment runs from an open point at (1,3) down to a closed point at (4,0).     Although , there is an open point at attached to the segment of the graph defined on the domain's subset interval that appears immediately to the left of . We call the -value 3 the left-limit of as approaches . We cannot use simple function evaluation to describe it, because can only mean 4.  Instead, we use what is called a limit operator to act on and write . The notation is how we indicate which -value we are looking at. The superscript - that appears after the value is how we indicate we are looking on the left side. The limit operator is acting on  , and the entire notation represents the left-limit of as approaches (or as approaches from the left).  Because the closed point at is connected to the graph using the domain's subset interval to the right of , we write and say the -value 4 is the right-limit of as approaches .  When we talk about a limit, we are not talking about the actual function value at a point. We are talking about the point that the function would connect to if we were to look at the domain's subset intervals immediately to the left or right of the point. In this case, the left- and right-limits are different , and so we say has a jump discontinuity at .     Explain in your own words how and are different. Which one refers to a closed point, and which one refers to an open point?      Explain in your own words how and mean different things even though they refer to the same point.      Section 2: Two-Sided Limits and Continuity   Now look at on the graph of . The graph just goes continuously through the point at , which corresponds to . Because the graph using the domain's subset interval to the left of connects to the point , we write . Similarly, the graph for the domain's subset interval to the right of is also connected to the point , so we also write . When the subset intervals to the left and right are both connected to the same point, the left- and right-limits have the same value, and we simply write without any superscript after the -value. This is called the two-sided limit .  In this case the left- and right-limits also agree with the actual function value , and we say is continuous at .  If the left- and right-limits agree with each other but do not agree with the function value, the two-sided limit exists but the function is not continuous. We say that has a removable discontinuity or hole at the -value.  Sometimes a limit does not exist (often abbreviated DNE). For example, if the graph has no points at all on one side of an -value, there is nothing for the graph to connect to on that side, so that one-sided limit does not exist. The two-sided limit exists only when both one-sided limits exist and are equal.  For each of the -values below, use the graph of in to answer the following.  What is the function value if it exists?  What are the left- and right-limits if they exist?  What is the two-sided limit if it exists?  Is the function continuous at the point?  Practice writing the correct equation for each value, either using function notation or limit operators.                                        Section 3: Limits of Piecewise Functions   For any -value, there are three things to compare: the left-limit, the right-limit, and the function value. Sometimes these are all the same point, and we say is continuous when they all agree. Otherwise, there is a discontinuity .  We look for the same information when using a formula instead of a graph. Consider the piecewise function . To find a function value , we choose the rule whose condition includes . To find a left-limit at , we use the rule that applies on the interval immediately to the left of , and ask what -value that rule approaches as gets to . To find a right-limit, we do the same with the rule on the interval immediately to the right of . It may help to sketch a representation of the domain's subintervals and the formulas used on each.  For each of the -values below, answer the same four questions:  What is the function value if it exists?  What are the left- and right-limits if they exist?  What is the two-sided limit if it exists?  Is the function continuous at the point?  Practice writing the correct equation for each value, either using function notation or limit operators.                                 Section 4: Limits Using Tables   When we learned to evaluate a function with a table, we could look at a single point: Find the -value that is the input, and then read off the -value that is the output. Limits do not work so simply. We need to see what value is approached as we consider a sequence of input values.  Consider the function , which is undefined at . We can not just plug into the formula and does not exist. The limit, on the other hand, does exist, although you may not know why at this stage. We can approximate its value by using values that are close to 4.  The right-sided limit is approximated by choosing a sequence of values with such that the values get closer and closer to 4, which we write . We will create a table summarizing the sequence of values.       4.1 0.248457    4.01 0.249844    4.001 0.249984    4.0001 0.249998    A table approximation never can guarantee an exact limit value, but we can look for a pattern. In this example, the closer gets to 4, the closer the value gets to 0.25. This suggests .  We can repeat the process from the left.       3.9 0.251582    3.99 0.250156    3.999 0.250016    3.9999 0.250002    We can see from the table that the left-limit suggests the same limit . Since both sides of the limit approach the same value, we would conclude there is a two-sided limit .     Use a table of values to estimate the one-sided limits of as . Does the two-sided limit exist?      Use a table of values to estimate the one-sided limits of as . (When using a calculator, be sure it is in radian mode.) Does the two-sided limit exist?     "
},
{
  "id": "activity-intuitive-limits-2-2",
  "level": "2",
  "url": "activity-intuitive-limits.html#activity-intuitive-limits-2-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "limit "
},
{
  "id": "ex-limits-one-sided",
  "level": "2",
  "url": "activity-intuitive-limits.html#ex-limits-one-sided",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Left- and Right-Limits.",
  "body": " Section 1: Left- and Right-Limits   Here is the same function whose graph we used when reading values from a graph.   The graph of   A piecewise graph with three pieces. A rising line segment runs from a closed point at (-4,1) up to an open point at (-2,3). A upward-curving parabola arc runs from a closed point at (-2,4) to a closed point at (1,1), with an open point (a hole) at (-0.5, 0.25) where the curve is interrupted. A falling line segment runs from an open point at (1,3) down to a closed point at (4,0).     Although , there is an open point at attached to the segment of the graph defined on the domain's subset interval that appears immediately to the left of . We call the -value 3 the left-limit of as approaches . We cannot use simple function evaluation to describe it, because can only mean 4.  Instead, we use what is called a limit operator to act on and write . The notation is how we indicate which -value we are looking at. The superscript - that appears after the value is how we indicate we are looking on the left side. The limit operator is acting on  , and the entire notation represents the left-limit of as approaches (or as approaches from the left).  Because the closed point at is connected to the graph using the domain's subset interval to the right of , we write and say the -value 4 is the right-limit of as approaches .  When we talk about a limit, we are not talking about the actual function value at a point. We are talking about the point that the function would connect to if we were to look at the domain's subset intervals immediately to the left or right of the point. In this case, the left- and right-limits are different , and so we say has a jump discontinuity at .     Explain in your own words how and are different. Which one refers to a closed point, and which one refers to an open point?      Explain in your own words how and mean different things even though they refer to the same point.    "
},
{
  "id": "ex-limits-two-sided",
  "level": "2",
  "url": "activity-intuitive-limits.html#ex-limits-two-sided",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Two-Sided Limits and Continuity.",
  "body": " Section 2: Two-Sided Limits and Continuity   Now look at on the graph of . The graph just goes continuously through the point at , which corresponds to . Because the graph using the domain's subset interval to the left of connects to the point , we write . Similarly, the graph for the domain's subset interval to the right of is also connected to the point , so we also write . When the subset intervals to the left and right are both connected to the same point, the left- and right-limits have the same value, and we simply write without any superscript after the -value. This is called the two-sided limit .  In this case the left- and right-limits also agree with the actual function value , and we say is continuous at .  If the left- and right-limits agree with each other but do not agree with the function value, the two-sided limit exists but the function is not continuous. We say that has a removable discontinuity or hole at the -value.  Sometimes a limit does not exist (often abbreviated DNE). For example, if the graph has no points at all on one side of an -value, there is nothing for the graph to connect to on that side, so that one-sided limit does not exist. The two-sided limit exists only when both one-sided limits exist and are equal.  For each of the -values below, use the graph of in to answer the following.  What is the function value if it exists?  What are the left- and right-limits if they exist?  What is the two-sided limit if it exists?  Is the function continuous at the point?  Practice writing the correct equation for each value, either using function notation or limit operators.                                      "
},
{
  "id": "ex-limits-piecewise",
  "level": "2",
  "url": "activity-intuitive-limits.html#ex-limits-piecewise",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Limits of Piecewise Functions.",
  "body": " Section 3: Limits of Piecewise Functions   For any -value, there are three things to compare: the left-limit, the right-limit, and the function value. Sometimes these are all the same point, and we say is continuous when they all agree. Otherwise, there is a discontinuity .  We look for the same information when using a formula instead of a graph. Consider the piecewise function . To find a function value , we choose the rule whose condition includes . To find a left-limit at , we use the rule that applies on the interval immediately to the left of , and ask what -value that rule approaches as gets to . To find a right-limit, we do the same with the rule on the interval immediately to the right of . It may help to sketch a representation of the domain's subintervals and the formulas used on each.  For each of the -values below, answer the same four questions:  What is the function value if it exists?  What are the left- and right-limits if they exist?  What is the two-sided limit if it exists?  Is the function continuous at the point?  Practice writing the correct equation for each value, either using function notation or limit operators.                               "
},
{
  "id": "ex-limits-table",
  "level": "2",
  "url": "activity-intuitive-limits.html#ex-limits-table",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Limits Using Tables.",
  "body": " Section 4: Limits Using Tables   When we learned to evaluate a function with a table, we could look at a single point: Find the -value that is the input, and then read off the -value that is the output. Limits do not work so simply. We need to see what value is approached as we consider a sequence of input values.  Consider the function , which is undefined at . We can not just plug into the formula and does not exist. The limit, on the other hand, does exist, although you may not know why at this stage. We can approximate its value by using values that are close to 4.  The right-sided limit is approximated by choosing a sequence of values with such that the values get closer and closer to 4, which we write . We will create a table summarizing the sequence of values.       4.1 0.248457    4.01 0.249844    4.001 0.249984    4.0001 0.249998    A table approximation never can guarantee an exact limit value, but we can look for a pattern. In this example, the closer gets to 4, the closer the value gets to 0.25. This suggests .  We can repeat the process from the left.       3.9 0.251582    3.99 0.250156    3.999 0.250016    3.9999 0.250002    We can see from the table that the left-limit suggests the same limit . Since both sides of the limit approach the same value, we would conclude there is a two-sided limit .     Use a table of values to estimate the one-sided limits of as . Does the two-sided limit exist?      Use a table of values to estimate the one-sided limits of as . (When using a calculator, be sure it is in radian mode.) Does the two-sided limit exist?    "
},
{
  "id": "activity-algebraic-limits",
  "level": "1",
  "url": "activity-algebraic-limits.html",
  "type": "Worksheet",
  "number": "",
  "title": "Finding Limits Algebraically",
  "body": " Finding Limits Algebraically   So far we have found limits by reading graphs, by following the pieces of a piecewise function, and by building tables of values. Each method tells us where a graph is headed as it approaches a point.  Today we compute limits directly from a formula. Many of the formulas we meet are fractions that become at the -value we care about, so the function value does not exist. We will see that simplifying the formula can show us what the graph is doing at that point: either a hole that can be filled in, or a vertical asymptote where the graph goes to or .    Section 1: Functions That Agree Except at a Point   Consider the two functions . The function is undefined at , since the denominator is zero there. The function is defined for every .       Complete the table. Write undefined if a function has no value.                           Factor the numerator of . Use the factored form to explain why and have the same output for every except .    How could we write as a piecewise function using the formula ?          The graph of is a line. Sketch it. Then sketch the graph of , using an open point wherever has no value.    Find , , and .    Compare your answer to . Is continuous at ? Is ?        Now define a third function . Find and . What does this tell you about how much the value of a function at matters for its limit as ?      Section 2: Cancelling Common Factors   In Section 1, we saw that and are the same function except at . The reason is the common factor in . For any , the fraction equals 1. At it is , which has no value. This observation gives us a general method.   The Agreement Principle  Suppose on the domain's subset intervals immediately to the left and right of , whether or not they agree at itself. Then and have the same left-limit and the same right-limit as .  In particular, if is continuous at , then .    Cancelling Common Factors  Because for , we may cancel a common factor from the numerator and denominator of a fraction. The simplified formula agrees with for every .  If the simplified formula is continuous at , the limit is found by evaluating it. The discontinuity of was a removable discontinuity : the simplified formula fills in the hole at the point whose -value is the value of the simplified formula at .    Evaluating a Formula  The notation only makes sense when a function has been given the name . To evaluate a formula without naming a function, we use an evaluation bar . For example, . We read this as the formula evaluated at . The subscript tells us which value replaces . (The bar is not an absolute value. The subscript is what marks it as an evaluation.)  The evaluation bar is only meaningful when the formula has a value at that -value. If a formula is continuous at , then finding its limit as is the same as evaluating it at .   For our example, we write . The first step only factors. The second step cancels, which is allowed because the formulas agree for . The third step is allowed because is continuous at , so its limit is found by evaluating it. Notice that is a continuous version of the original formula. It is not the same function, since it has the value 4 at and does not exist.   Remark: For now, we accept that a formula involving only simple algebraic operations of arithmetic and integer powers is continuous at every -value where it can be evaluated without dividing by zero. This is what lets us replace a limit by an evaluation. We will justify this claim later, after we state the formal definition of a limit and prove limit rules from that definition.  For each function below, answer the following.  Which -value makes both the numerator and the denominator zero? What does this say about at that -value?  Cancel the common factor to write the simplified formula.  Evaluate the simplified formula at that -value, using the evaluation bar, to find the limit.  Give the coordinates of the hole in the graph of .  Practice writing each step as an equation, using limit operators and the evaluation bar.                   Section 3: When Cancelling Is Not Enough   Not every zero of a denominator can be cancelled. Consider as . The numerator evaluates to a nonzero value at and there is no common factor to cancel. As gets close to 2, the numerator gets close to 3 while the denominator gets close to 0, so the fraction becomes very large in size. To decide whether it is large and positive or large and negative, we use sign analysis on the domain's subset intervals immediately to each side of . Here is the sign chart for this formula.   Sign chart for   A number line with tick marks at -1 and 2. Above the tick at -1 is the label 0, and above the tick at 2 is the label VA. The formula is positive to the left of -1, negative between -1 and 2, and positive to the right of 2.      Just to the left of 2, on the interval : is negative.  Just to the right of 2, on the interval : is positive.   Because the graph approaches the vertical asymptote and we know which sign the function has, the function goes down without bound on the left and up without bound on the right. We write .  The symbols and are not numbers. This notation says that the limit does not exist as a real number, and it also says how the graph fails to approach a number: the outputs increase or decrease without bound. Always include the sign. If the left- and right-limits are the same infinite limit, we may write the two-sided limit with that sign. If one side is and the other is , the two-sided limit does not exist.   Vertical Asymptotes  We say has a vertical asymptote at to mean at least one of the one-sided limits as is or .   We have seen that a zero of a denominator produces trouble in a graph. The new idea is that we must cancel common factors first . After cancelling, there are two possibilities at .   The simplified formula is continuous at . The limit is the value of the simplified formula, and the graph has a hole.  The simplified formula still divides by zero at . The graph has a vertical asymptote, and the one-sided limits are or .   For each function below, answer the following.  Cancel any common factors to write the simplified formula.  Does the simplified formula still divide by zero at the given -value?  Use the signs of the factors just to the left and just to the right of the -value to find each one-sided limit.  State the two-sided limit, or state that it does not exist.  Practice writing each step as an equation, using limit operators.      as   Cancel together first. Then split your group into two pairs, one for each side. Compare your results at the end.     Cancel common factors to write the simplified formula.      Pair 1: Find .      Pair 2: Find .      State the two-sided limit, or state that it does not exist.        as       Section 4: Hole or Asymptote?   Here is a single function with two zeros in its denominator: . The denominator is zero at both and , but we will see that these two -values behave differently.  For each of the -values below, answer the following.  Find the limit as approaches the value, using one-sided limits if they differ. Use or where appropriate.  Is continuous at the point? If not, is it a hole or a vertical asymptote?  Practice writing the correct equation for each value, using function notation, limit operators, or the evaluation bar as appropriate.                          Section 5: Factoring First   In the previous sections, the formulas were already factored. Usually they are not. Before we can cancel, we must factor the numerator and denominator completely. Then we can follow the same steps as before.  For each limit below, factor, cancel, and decide whether the graph has a hole or a vertical asymptote at the given -value. Find the limit, or the one-sided limits.                  "
},
{
  "id": "ex-algebraic-agree",
  "level": "2",
  "url": "activity-algebraic-limits.html#ex-algebraic-agree",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Functions That Agree Except at a Point.",
  "body": " Section 1: Functions That Agree Except at a Point   Consider the two functions . The function is undefined at , since the denominator is zero there. The function is defined for every .       Complete the table. Write undefined if a function has no value.                           Factor the numerator of . Use the factored form to explain why and have the same output for every except .    How could we write as a piecewise function using the formula ?          The graph of is a line. Sketch it. Then sketch the graph of , using an open point wherever has no value.    Find , , and .    Compare your answer to . Is continuous at ? Is ?        Now define a third function . Find and . What does this tell you about how much the value of a function at matters for its limit as ?    "
},
{
  "id": "ex-algebraic-cancel",
  "level": "2",
  "url": "activity-algebraic-limits.html#ex-algebraic-cancel",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Cancelling Common Factors.",
  "body": " Section 2: Cancelling Common Factors   In Section 1, we saw that and are the same function except at . The reason is the common factor in . For any , the fraction equals 1. At it is , which has no value. This observation gives us a general method.   The Agreement Principle  Suppose on the domain's subset intervals immediately to the left and right of , whether or not they agree at itself. Then and have the same left-limit and the same right-limit as .  In particular, if is continuous at , then .    Cancelling Common Factors  Because for , we may cancel a common factor from the numerator and denominator of a fraction. The simplified formula agrees with for every .  If the simplified formula is continuous at , the limit is found by evaluating it. The discontinuity of was a removable discontinuity : the simplified formula fills in the hole at the point whose -value is the value of the simplified formula at .    Evaluating a Formula  The notation only makes sense when a function has been given the name . To evaluate a formula without naming a function, we use an evaluation bar . For example, . We read this as the formula evaluated at . The subscript tells us which value replaces . (The bar is not an absolute value. The subscript is what marks it as an evaluation.)  The evaluation bar is only meaningful when the formula has a value at that -value. If a formula is continuous at , then finding its limit as is the same as evaluating it at .   For our example, we write . The first step only factors. The second step cancels, which is allowed because the formulas agree for . The third step is allowed because is continuous at , so its limit is found by evaluating it. Notice that is a continuous version of the original formula. It is not the same function, since it has the value 4 at and does not exist.   Remark: For now, we accept that a formula involving only simple algebraic operations of arithmetic and integer powers is continuous at every -value where it can be evaluated without dividing by zero. This is what lets us replace a limit by an evaluation. We will justify this claim later, after we state the formal definition of a limit and prove limit rules from that definition.  For each function below, answer the following.  Which -value makes both the numerator and the denominator zero? What does this say about at that -value?  Cancel the common factor to write the simplified formula.  Evaluate the simplified formula at that -value, using the evaluation bar, to find the limit.  Give the coordinates of the hole in the graph of .  Practice writing each step as an equation, using limit operators and the evaluation bar.                 "
},
{
  "id": "ex-algebraic-asymptote",
  "level": "2",
  "url": "activity-algebraic-limits.html#ex-algebraic-asymptote",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: When Cancelling Is Not Enough.",
  "body": " Section 3: When Cancelling Is Not Enough   Not every zero of a denominator can be cancelled. Consider as . The numerator evaluates to a nonzero value at and there is no common factor to cancel. As gets close to 2, the numerator gets close to 3 while the denominator gets close to 0, so the fraction becomes very large in size. To decide whether it is large and positive or large and negative, we use sign analysis on the domain's subset intervals immediately to each side of . Here is the sign chart for this formula.   Sign chart for   A number line with tick marks at -1 and 2. Above the tick at -1 is the label 0, and above the tick at 2 is the label VA. The formula is positive to the left of -1, negative between -1 and 2, and positive to the right of 2.      Just to the left of 2, on the interval : is negative.  Just to the right of 2, on the interval : is positive.   Because the graph approaches the vertical asymptote and we know which sign the function has, the function goes down without bound on the left and up without bound on the right. We write .  The symbols and are not numbers. This notation says that the limit does not exist as a real number, and it also says how the graph fails to approach a number: the outputs increase or decrease without bound. Always include the sign. If the left- and right-limits are the same infinite limit, we may write the two-sided limit with that sign. If one side is and the other is , the two-sided limit does not exist.   Vertical Asymptotes  We say has a vertical asymptote at to mean at least one of the one-sided limits as is or .   We have seen that a zero of a denominator produces trouble in a graph. The new idea is that we must cancel common factors first . After cancelling, there are two possibilities at .   The simplified formula is continuous at . The limit is the value of the simplified formula, and the graph has a hole.  The simplified formula still divides by zero at . The graph has a vertical asymptote, and the one-sided limits are or .   For each function below, answer the following.  Cancel any common factors to write the simplified formula.  Does the simplified formula still divide by zero at the given -value?  Use the signs of the factors just to the left and just to the right of the -value to find each one-sided limit.  State the two-sided limit, or state that it does not exist.  Practice writing each step as an equation, using limit operators.      as   Cancel together first. Then split your group into two pairs, one for each side. Compare your results at the end.     Cancel common factors to write the simplified formula.      Pair 1: Find .      Pair 2: Find .      State the two-sided limit, or state that it does not exist.        as     "
},
{
  "id": "ex-algebraic-classify",
  "level": "2",
  "url": "activity-algebraic-limits.html#ex-algebraic-classify",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Hole or Asymptote?",
  "body": " Section 4: Hole or Asymptote?   Here is a single function with two zeros in its denominator: . The denominator is zero at both and , but we will see that these two -values behave differently.  For each of the -values below, answer the following.  Find the limit as approaches the value, using one-sided limits if they differ. Use or where appropriate.  Is continuous at the point? If not, is it a hole or a vertical asymptote?  Practice writing the correct equation for each value, using function notation, limit operators, or the evaluation bar as appropriate.                        "
},
{
  "id": "ex-algebraic-factor-first",
  "level": "2",
  "url": "activity-algebraic-limits.html#ex-algebraic-factor-first",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "Section 5: Factoring First.",
  "body": " Section 5: Factoring First   In the previous sections, the formulas were already factored. Usually they are not. Before we can cancel, we must factor the numerator and denominator completely. Then we can follow the same steps as before.  For each limit below, factor, cancel, and decide whether the graph has a hole or a vertical asymptote at the given -value. Find the limit, or the one-sided limits.                 "
},
{
  "id": "activity-limits-at-infinity",
  "level": "1",
  "url": "activity-limits-at-infinity.html",
  "type": "Worksheet",
  "number": "",
  "title": "Limits at Infinity",
  "body": " Limits at Infinity   Last time we studied what a graph does as approaches a number , and we saw two outcomes at trouble spots: a hole, where the outputs approach a number, and a vertical asymptote, where the outputs go to or .  Today we turn the question around and ask what a graph does as itself grows without bound, in either direction. Does the graph level off toward a single height , or does it keep climbing or falling? Answering this describes the far left and far right ends of a graph, and it will help us understand the overall shape of a function.    Section 1: What Happens When x Gets Huge?   Consider the three functions . Instead of reading a graph, we will watch the outputs as the inputs become very large. Use a calculator as needed.       Complete the table.                         As increases without bound, what happens to the outputs of each function? Does it approach a number (which one?), or does it grow without bound (up or down?)          Now let be negative and grow in size. Complete the table.                         As decreases without bound, what happens to the outputs of each function? Which function behaves differently than it did in the previous task, and why?        Section 2: Limits Using Infinite Arithmetic   We need notation for what we just observed. We write (read increases without bound , meaning ) and (read decreases without bound ).   Limits at Infinity  We write to mean that the outputs of get close to the real number as increases without bound. We write to mean the same thing as decreases without bound. As in the previous activity, a limit may instead be or , which says the outputs grow without bound.    Horizontal Asymptotes  The line is a horizontal asymptote of the graph of if as or as . In symbols, if . Only one of the two limits needs to equal . The two ends of a graph may even level off at different heights, giving two different horizontal asymptotes.  A horizontal asymptote describes only the far left or far right end of the graph. Unlike a vertical asymptote, a graph can cross a horizontal asymptote, even many times. For example, we will see in Section 4 that the graph of has the horizontal asymptote , yet it crosses that line at .   When for a number , we found limits by evaluating a continuous formula. Since is not a number, we cannot literally evaluate at it. Instead, we use infinite arithmetic , a set of rules that record how quantities behave when some of them grow without bound.   Infinite Arithmetic  Let be a real number. The following are safe to use.   Addition of the same sign infinity:   Multiplication of either sign infinity:   Adding a real number does not change an infinite limit:   Multiplying by a nonzero real number keeps the limit infinite. Signs follow the usual rules:   Dividing a number by infinity gives zero:    Powers follow from these rules. As , every positive integer power goes to . As , goes to when is even and to when is odd.  Negative powers of as approach 0.    Indeterminate Forms  Some arithmetic does not work. The forms are indeterminate , just like . When infinite arithmetic produces one of them, we learn nothing about the limit. We must first find a new formula, one that gives the same outputs, and only then use the infinite values.   We write the arithmetic directly inside the steps of a limit. For example, . Because the limit is the real number 2, the line is a horizontal asymptote. Each here is shorthand for this quantity grows without bound . We accept these rules for now and will justify them after we state the formal definition of a limit.     Use limit notation to summarize what you found in Section 1. Write the limit of each of , , and as and as . For each limit that is a real number, write the equation of the horizontal asymptote.      Use infinite arithmetic to find .      Use infinite arithmetic to find . Since the limit is a real number, write the equation of the horizontal asymptote.      Section 3: When Infinities Compete   Consider . If we apply infinite arithmetic directly, and , so we get . This is indeterminate. One term attempts to increase the outputs without bound, the other attempts to decrease without bound, and we cannot tell which one wins.  The fix is to rewrite the formula first. In a sum of powers of , the dominant power is the highest power of . We factor out the dominant power from every term: .  Now the formula is a product of two pieces, and neither piece is indeterminate. The first piece grows without bound. The second piece approaches a number that is not zero. By infinite arithmetic, the product is infinite, with the sign of that number.  Notice why the term did not matter. After factoring, it became , which approaches zero as grows. Every term that has a lower power than the dominant power is divided by a positive power of once the dominant power is factored out, and so it vanishes. The dominant power is the only part that is left to decide the answer.  For each limit below, answer the following.  Identify the dominant power of and factor it out of every term.  Simplify so that each term inside the other factor is either a number or a number divided by a power of .  Use infinite arithmetic on each factor, then combine them to find the limit.  Practice writing each step as an equation, using limit operators and infinite arithmetic.                   Section 4: Fractions That Become Infinity over Infinity   Now consider a fraction such as . The numerator goes to and so does the denominator, so direct arithmetic gives , which is indeterminate.  We use the same idea as in Section 3. Factor the dominant power out of the numerator and out of the denominator, separately. Then cancel the common powers of . This cancellation is allowed because when is very large, so the new formula agrees with the original one where it matters, just as in the previous activity. . The limit is a real number, so the line is a horizontal asymptote. Every term other than the dominant ones ended up as a number divided by a power of , and each of those approached zero.  The dominant powers in the numerator and the denominator do not have to match. When they differ, some power of remains after cancelling, and infinite arithmetic still handles it.  For each limit below, answer the following.  Identify the dominant power of in the numerator and in the denominator, and factor each out.  Cancel the common powers of and write the simplified formula.  Use infinite arithmetic to find the limit. If the limit is a real number, write the equation of the horizontal asymptote.  Practice writing each step as an equation, using limit operators and infinite arithmetic.                          Look at your work for . (This graph crosses its horizontal asymptote at . Check that there.) Which terms of the original formula did not change the final answer? Point to the step where each one became a number divided by a power of , and explain why such a term cannot change the limit.      Compare your three answers. In each, was the dominant power in the numerator larger than, smaller than, or the same as in the denominator? What kind of answer did you get each time (a nonzero number, zero, or an infinite limit), and which of the three graphs have a horizontal asymptote? Give its equation.     "
},
{
  "id": "ex-infinity-growth",
  "level": "2",
  "url": "activity-limits-at-infinity.html#ex-infinity-growth",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: What Happens When x Gets Huge?",
  "body": " Section 1: What Happens When x Gets Huge?   Consider the three functions . Instead of reading a graph, we will watch the outputs as the inputs become very large. Use a calculator as needed.       Complete the table.                         As increases without bound, what happens to the outputs of each function? Does it approach a number (which one?), or does it grow without bound (up or down?)          Now let be negative and grow in size. Complete the table.                         As decreases without bound, what happens to the outputs of each function? Which function behaves differently than it did in the previous task, and why?      "
},
{
  "id": "ex-infinity-arithmetic",
  "level": "2",
  "url": "activity-limits-at-infinity.html#ex-infinity-arithmetic",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Limits Using Infinite Arithmetic.",
  "body": " Section 2: Limits Using Infinite Arithmetic   We need notation for what we just observed. We write (read increases without bound , meaning ) and (read decreases without bound ).   Limits at Infinity  We write to mean that the outputs of get close to the real number as increases without bound. We write to mean the same thing as decreases without bound. As in the previous activity, a limit may instead be or , which says the outputs grow without bound.    Horizontal Asymptotes  The line is a horizontal asymptote of the graph of if as or as . In symbols, if . Only one of the two limits needs to equal . The two ends of a graph may even level off at different heights, giving two different horizontal asymptotes.  A horizontal asymptote describes only the far left or far right end of the graph. Unlike a vertical asymptote, a graph can cross a horizontal asymptote, even many times. For example, we will see in Section 4 that the graph of has the horizontal asymptote , yet it crosses that line at .   When for a number , we found limits by evaluating a continuous formula. Since is not a number, we cannot literally evaluate at it. Instead, we use infinite arithmetic , a set of rules that record how quantities behave when some of them grow without bound.   Infinite Arithmetic  Let be a real number. The following are safe to use.   Addition of the same sign infinity:   Multiplication of either sign infinity:   Adding a real number does not change an infinite limit:   Multiplying by a nonzero real number keeps the limit infinite. Signs follow the usual rules:   Dividing a number by infinity gives zero:    Powers follow from these rules. As , every positive integer power goes to . As , goes to when is even and to when is odd.  Negative powers of as approach 0.    Indeterminate Forms  Some arithmetic does not work. The forms are indeterminate , just like . When infinite arithmetic produces one of them, we learn nothing about the limit. We must first find a new formula, one that gives the same outputs, and only then use the infinite values.   We write the arithmetic directly inside the steps of a limit. For example, . Because the limit is the real number 2, the line is a horizontal asymptote. Each here is shorthand for this quantity grows without bound . We accept these rules for now and will justify them after we state the formal definition of a limit.     Use limit notation to summarize what you found in Section 1. Write the limit of each of , , and as and as . For each limit that is a real number, write the equation of the horizontal asymptote.      Use infinite arithmetic to find .      Use infinite arithmetic to find . Since the limit is a real number, write the equation of the horizontal asymptote.    "
},
{
  "id": "ex-infinity-difference",
  "level": "2",
  "url": "activity-limits-at-infinity.html#ex-infinity-difference",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: When Infinities Compete.",
  "body": " Section 3: When Infinities Compete   Consider . If we apply infinite arithmetic directly, and , so we get . This is indeterminate. One term attempts to increase the outputs without bound, the other attempts to decrease without bound, and we cannot tell which one wins.  The fix is to rewrite the formula first. In a sum of powers of , the dominant power is the highest power of . We factor out the dominant power from every term: .  Now the formula is a product of two pieces, and neither piece is indeterminate. The first piece grows without bound. The second piece approaches a number that is not zero. By infinite arithmetic, the product is infinite, with the sign of that number.  Notice why the term did not matter. After factoring, it became , which approaches zero as grows. Every term that has a lower power than the dominant power is divided by a positive power of once the dominant power is factored out, and so it vanishes. The dominant power is the only part that is left to decide the answer.  For each limit below, answer the following.  Identify the dominant power of and factor it out of every term.  Simplify so that each term inside the other factor is either a number or a number divided by a power of .  Use infinite arithmetic on each factor, then combine them to find the limit.  Practice writing each step as an equation, using limit operators and infinite arithmetic.                 "
},
{
  "id": "ex-infinity-quotient",
  "level": "2",
  "url": "activity-limits-at-infinity.html#ex-infinity-quotient",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Fractions That Become Infinity over Infinity.",
  "body": " Section 4: Fractions That Become Infinity over Infinity   Now consider a fraction such as . The numerator goes to and so does the denominator, so direct arithmetic gives , which is indeterminate.  We use the same idea as in Section 3. Factor the dominant power out of the numerator and out of the denominator, separately. Then cancel the common powers of . This cancellation is allowed because when is very large, so the new formula agrees with the original one where it matters, just as in the previous activity. . The limit is a real number, so the line is a horizontal asymptote. Every term other than the dominant ones ended up as a number divided by a power of , and each of those approached zero.  The dominant powers in the numerator and the denominator do not have to match. When they differ, some power of remains after cancelling, and infinite arithmetic still handles it.  For each limit below, answer the following.  Identify the dominant power of in the numerator and in the denominator, and factor each out.  Cancel the common powers of and write the simplified formula.  Use infinite arithmetic to find the limit. If the limit is a real number, write the equation of the horizontal asymptote.  Practice writing each step as an equation, using limit operators and infinite arithmetic.                          Look at your work for . (This graph crosses its horizontal asymptote at . Check that there.) Which terms of the original formula did not change the final answer? Point to the step where each one became a number divided by a power of , and explain why such a term cannot change the limit.      Compare your three answers. In each, was the dominant power in the numerator larger than, smaller than, or the same as in the denominator? What kind of answer did you get each time (a nonzero number, zero, or an infinite limit), and which of the three graphs have a horizontal asymptote? Give its equation.    "
},
{
  "id": "activity-limit-definition",
  "level": "1",
  "url": "activity-limit-definition.html",
  "type": "Worksheet",
  "number": "",
  "title": "The Definition of a Limit",
  "body": " The Definition of a Limit   The limit is a value if the value of converges to when from the left and right. The value of itself is not relevant. We need a way to formalize what this means. Rules of limits will eventually all be based on the definition that we choose.  In order to be precise, we need to be able to say what it means for to converge to a value as . When we looked at limits using a table, we saw that the value of was becoming closer to a final value when was getting closer to . Limits are based on the idea of distance between values.  For two numbers and , the distance is measured as the absolute value of their difference, . In a limit statement, we are interested in two different distances at the same time: measures the distance is away from and measures the distance is away from .   Definition of a Limit   means that for every , there exists some so that whenever .    Limits are really about approximation. The value of the limit represents some value that we want to know but that in principle is something we can only approximate. The function is the rule of approximation based on choosing values of that get progressively closer to .  The inequality means . The value represents an acceptable tolerance of error in our approximation, or how close we require to be to . The inequality means . The additional requirement means . The value represents how close needs to be to in order to be guaranteed that is within of .    Section 1: Absolute Value Inequalities   An absolute value inequality such as says that the distance from to is less than . Equivalently, , which is an interval centered at .  For each statement below, answer the following.  Write an absolute value inequality that represents the statement.  Write the set of values that satisfy the inequality as an interval.        The distance that is away from 2 is less than 0.1.        The mass (g) of an object is within 0.05 grams of 10 grams.        The height (m) of a plant is within 0.01 m of 2.4 m.       Section 2: Distance Between Function Values   The same idea applies to outputs. The distance between the output and the value is . If we write , then the inequality describes a horizontal strip around the line . The graph of is inside the strip exactly for the -values where .  In this section, let and . Notice that , so the graph of crosses the line at .     Write an absolute value inequality that represents the distance between and is less than 0.2 .      Write the absolute value inequality is within 0.2 units of 7 and interpret it as an interval of -values.      Sketch the graph of and the horizontal line . Then draw a horizontal strip surrounding that line that represents . Label the -values of the lower and upper edges of the strip. (The strip is narrow, so your sketch does not need to be to scale.)      Identify the -values for which . These are the -values for which the graph of is inside the strip. Write them as an interval.      The graph crosses at . Is the interval of -values you found centered at ? How far does it extend to the left of and to the right of ? Write your answer as an absolute value inequality of the form .      Section 3: A Function That Is Not Linear   Now repeat the process with and , using the distance . Notice that , so we again center our attention on .     Write an absolute value inequality that represents the distance between and 4 is less than 0.1 , and rewrite it as a compound inequality for .      Use a graphing calculator to graph , , and . Find the -coordinates of the two intersection points near . Record each with at least 4 decimal places, and then write the interval of -values near 2 for which the graph is inside the strip .       How far is the left endpoint of your interval from ? How far is the right endpoint from ?  Is your interval symmetric around ?  What is the widest distance from so that every with stays inside your interval?       Section 4: Describing the Limit Definition   In the previous sections you carried out the key step of the limit definition for one choice of . In general, the definition describes the following process, which is illustrated in .   A strip and a symmetric neighborhood for , , and . The value of is chosen large so the picture is readable. The half-filled point at indicates that the limit ignores whether or not.   The graph of an upward-curving parabola passing through the point (2,4). A horizontal shaded strip surrounds the line y=4, with edges labeled L minus epsilon and L plus epsilon on the y-axis. Two vertical dashed lines mark the interval from a minus delta to a plus delta on the x-axis, centered at a=2. Within that interval the graph stays inside the strip. The point on the graph at x=a is drawn half-filled, to show that it may or may not be part of the graph.     The point on the graph at is drawn half-filled on purpose. The limit ignores the value of , so the point may or may not be included in the graph at . Only the behavior of the graph near matters.   Given any value of , we can create the strip and look at to find the set of -values for which .  We then verify that is inside an interval within this set, possibly excluding the actual value of itself. The value represents a symmetric neighborhood with completely contained in the solution set of .  If this works for every positive choice for , then the limit statement is true. If there is any value of such that this fails to work, then the limit statement is false.      For , , and , you found in Section 2 the set of -values that works for . What is the largest value of that works? Would a smaller positive value of also work? Explain.      For , , and , use your work in Section 3 to give a value of that works for . Then explain why does not work by finding a specific with for which is false.      Suppose someone claims that . Test the claim with .   Find the set of -values for which .  Is inside an interval within this set? Is there any value of that works?  What does this tell you about the claim?       Suppose someone claims that . Test the claim with two different tolerances, using a graph or by solving the inequalities.   For , find the set of -values for which . Is inside an interval within this set? If so, give a value of that works.  For , find the set of -values for which . Is inside an interval within this set? Is there any value of that works?  Is the claim true or false? Explain why a choice of that works for one value of is not enough.      "
},
{
  "id": "activity-limit-definition-2-3",
  "level": "2",
  "url": "activity-limit-definition.html#activity-limit-definition-2-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "distance "
},
{
  "id": "ex-limit-def-abs-value",
  "level": "2",
  "url": "activity-limit-definition.html#ex-limit-def-abs-value",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Absolute Value Inequalities.",
  "body": " Section 1: Absolute Value Inequalities   An absolute value inequality such as says that the distance from to is less than . Equivalently, , which is an interval centered at .  For each statement below, answer the following.  Write an absolute value inequality that represents the statement.  Write the set of values that satisfy the inequality as an interval.        The distance that is away from 2 is less than 0.1.        The mass (g) of an object is within 0.05 grams of 10 grams.        The height (m) of a plant is within 0.01 m of 2.4 m.     "
},
{
  "id": "ex-limit-def-function-distance",
  "level": "2",
  "url": "activity-limit-definition.html#ex-limit-def-function-distance",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Distance Between Function Values.",
  "body": " Section 2: Distance Between Function Values   The same idea applies to outputs. The distance between the output and the value is . If we write , then the inequality describes a horizontal strip around the line . The graph of is inside the strip exactly for the -values where .  In this section, let and . Notice that , so the graph of crosses the line at .     Write an absolute value inequality that represents the distance between and is less than 0.2 .      Write the absolute value inequality is within 0.2 units of 7 and interpret it as an interval of -values.      Sketch the graph of and the horizontal line . Then draw a horizontal strip surrounding that line that represents . Label the -values of the lower and upper edges of the strip. (The strip is narrow, so your sketch does not need to be to scale.)      Identify the -values for which . These are the -values for which the graph of is inside the strip. Write them as an interval.      The graph crosses at . Is the interval of -values you found centered at ? How far does it extend to the left of and to the right of ? Write your answer as an absolute value inequality of the form .    "
},
{
  "id": "ex-limit-def-quadratic",
  "level": "2",
  "url": "activity-limit-definition.html#ex-limit-def-quadratic",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: A Function That Is Not Linear.",
  "body": " Section 3: A Function That Is Not Linear   Now repeat the process with and , using the distance . Notice that , so we again center our attention on .     Write an absolute value inequality that represents the distance between and 4 is less than 0.1 , and rewrite it as a compound inequality for .      Use a graphing calculator to graph , , and . Find the -coordinates of the two intersection points near . Record each with at least 4 decimal places, and then write the interval of -values near 2 for which the graph is inside the strip .       How far is the left endpoint of your interval from ? How far is the right endpoint from ?  Is your interval symmetric around ?  What is the widest distance from so that every with stays inside your interval?     "
},
{
  "id": "ex-limit-def-epsilon-delta",
  "level": "2",
  "url": "activity-limit-definition.html#ex-limit-def-epsilon-delta",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Describing the Limit Definition.",
  "body": " Section 4: Describing the Limit Definition   In the previous sections you carried out the key step of the limit definition for one choice of . In general, the definition describes the following process, which is illustrated in .   A strip and a symmetric neighborhood for , , and . The value of is chosen large so the picture is readable. The half-filled point at indicates that the limit ignores whether or not.   The graph of an upward-curving parabola passing through the point (2,4). A horizontal shaded strip surrounds the line y=4, with edges labeled L minus epsilon and L plus epsilon on the y-axis. Two vertical dashed lines mark the interval from a minus delta to a plus delta on the x-axis, centered at a=2. Within that interval the graph stays inside the strip. The point on the graph at x=a is drawn half-filled, to show that it may or may not be part of the graph.     The point on the graph at is drawn half-filled on purpose. The limit ignores the value of , so the point may or may not be included in the graph at . Only the behavior of the graph near matters.   Given any value of , we can create the strip and look at to find the set of -values for which .  We then verify that is inside an interval within this set, possibly excluding the actual value of itself. The value represents a symmetric neighborhood with completely contained in the solution set of .  If this works for every positive choice for , then the limit statement is true. If there is any value of such that this fails to work, then the limit statement is false.      For , , and , you found in Section 2 the set of -values that works for . What is the largest value of that works? Would a smaller positive value of also work? Explain.      For , , and , use your work in Section 3 to give a value of that works for . Then explain why does not work by finding a specific with for which is false.      Suppose someone claims that . Test the claim with .   Find the set of -values for which .  Is inside an interval within this set? Is there any value of that works?  What does this tell you about the claim?       Suppose someone claims that . Test the claim with two different tolerances, using a graph or by solving the inequalities.   For , find the set of -values for which . Is inside an interval within this set? If so, give a value of that works.  For , find the set of -values for which . Is inside an interval within this set? Is there any value of that works?  Is the claim true or false? Explain why a choice of that works for one value of is not enough.     "
},
{
  "id": "activity-limit-error-tolerance",
  "level": "1",
  "url": "activity-limit-error-tolerance.html",
  "type": "Worksheet",
  "number": "",
  "title": "Limits as Error Tolerance",
  "body": " Limits as Error Tolerance   In the real world, a formula predicts a quantity from an input, which we can only control to a certain precision. A machine cannot cut a side length of exactly 2 meters, and a driver cannot hold a speed of exactly 60 miles per hour. The question that matters in practice is this: how precisely must we control the input so that the predicted output stays within an acceptable error?   In the activity we gave the limit definition and saw that is an acceptable tolerance of error in the output and is how close the input must be to guarantee it. Today we give that definition a physical meaning in two situations, and we see that the answer to the practical question is exactly what a limit statement says.    Section 1: What the Tiles Were Telling Us   In the activity you worked out the specific example with . That example has a physical meaning. The area covered by a square tile is , where is the side length in meters. A tile with side has exactly of area, but a cutting machine can only control the side length so precisely. Suppose the manufacturer insists that every tile have an area within of . The side lengths you found that work are about , which is roughly below 2 and above 2. Because the neighborhood is symmetric, the machine is guaranteed to be safe only if it stays within the smaller distance, about meters, of the target. Any smaller also works.     For the tile problem with and , answer the following.  What does measure, and in what units?  What does measure, and in what units?  Complete the statement using : if , then .        Section 2: Larger Tiles   The manufacturer also produces larger tiles with target side length meters and target area . The area must again be within of the target. This corresponds to the limit statement .     Find an input tolerance that works for with . Show the interval of acceptable areas, the interval of acceptable side lengths, and the two distances from .        Explain what your means for the person running the cutting machine.  Compare it to the for the 2 meter tile. Which tile needs the more precise cut, and why, in terms of how much the area changes when the side length changes a little?       Notice what the definition of the limit promises. Regardless of how small the required tolerance is chosen , you will be able to find a precision for the input that achieves it. We tested only , but the claim is about every . If there is even one for which no works, then the limit statement was not valid.     Section 3: Travel Time and Speed   A delivery truck makes a trip of 120 miles at a constant speed of miles per hour. The travel time in hours is . At mph the trip takes exactly 2 hours. The company needs the arrival time to be within hours of 2 hours. How much can the driver's speed vary from 60 mph? Explain how this relates to the definition of a limit.   Travel time . The axes do not start at zero.   A decreasing curve showing travel time in hours against speed in miles per hour, for speeds from 45 to 75 mph. The curve passes through a closed point at (60, 2).        Answer the following, in order.  Write the set of acceptable travel times as an interval of -values. Indicate on the -axis of the graph and create a horizontal strip.  Solve for the interval of speeds that produce an acceptable time.  Mark the interval of acceptable speeds on the -axis and draw the vertical lines that connect it to the horizontal strip you drew.  How far below 60 mph and how far above 60 mph may the speed be?  What input tolerance should the driver use so that every speed within of 60 mph gives an acceptable time?          Write the limit statement that this situation illustrates.  Complete the statement with your numbers: if , then .       "
},
{
  "id": "ex-tolerance-square",
  "level": "2",
  "url": "activity-limit-error-tolerance.html#ex-tolerance-square",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: What the Tiles Were Telling Us.",
  "body": " Section 1: What the Tiles Were Telling Us   In the activity you worked out the specific example with . That example has a physical meaning. The area covered by a square tile is , where is the side length in meters. A tile with side has exactly of area, but a cutting machine can only control the side length so precisely. Suppose the manufacturer insists that every tile have an area within of . The side lengths you found that work are about , which is roughly below 2 and above 2. Because the neighborhood is symmetric, the machine is guaranteed to be safe only if it stays within the smaller distance, about meters, of the target. Any smaller also works.     For the tile problem with and , answer the following.  What does measure, and in what units?  What does measure, and in what units?  Complete the statement using : if , then .      "
},
{
  "id": "ex-tolerance-larger-square",
  "level": "2",
  "url": "activity-limit-error-tolerance.html#ex-tolerance-larger-square",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Larger Tiles.",
  "body": " Section 2: Larger Tiles   The manufacturer also produces larger tiles with target side length meters and target area . The area must again be within of the target. This corresponds to the limit statement .     Find an input tolerance that works for with . Show the interval of acceptable areas, the interval of acceptable side lengths, and the two distances from .        Explain what your means for the person running the cutting machine.  Compare it to the for the 2 meter tile. Which tile needs the more precise cut, and why, in terms of how much the area changes when the side length changes a little?       Notice what the definition of the limit promises. Regardless of how small the required tolerance is chosen , you will be able to find a precision for the input that achieves it. We tested only , but the claim is about every . If there is even one for which no works, then the limit statement was not valid.   "
},
{
  "id": "ex-tolerance-travel-time",
  "level": "2",
  "url": "activity-limit-error-tolerance.html#ex-tolerance-travel-time",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Travel Time and Speed.",
  "body": " Section 3: Travel Time and Speed   A delivery truck makes a trip of 120 miles at a constant speed of miles per hour. The travel time in hours is . At mph the trip takes exactly 2 hours. The company needs the arrival time to be within hours of 2 hours. How much can the driver's speed vary from 60 mph? Explain how this relates to the definition of a limit.   Travel time . The axes do not start at zero.   A decreasing curve showing travel time in hours against speed in miles per hour, for speeds from 45 to 75 mph. The curve passes through a closed point at (60, 2).        Answer the following, in order.  Write the set of acceptable travel times as an interval of -values. Indicate on the -axis of the graph and create a horizontal strip.  Solve for the interval of speeds that produce an acceptable time.  Mark the interval of acceptable speeds on the -axis and draw the vertical lines that connect it to the horizontal strip you drew.  How far below 60 mph and how far above 60 mph may the speed be?  What input tolerance should the driver use so that every speed within of 60 mph gives an acceptable time?          Write the limit statement that this situation illustrates.  Complete the statement with your numbers: if , then .      "
},
{
  "id": "handout-limit-proofs",
  "level": "1",
  "url": "handout-limit-proofs.html",
  "type": "Handout",
  "number": "",
  "title": "Proving Limits with the Definition",
  "body": " Proving Limits with the Definition   In The Definition of a Limit and Limits as Error Tolerance we found a working for specific choices of . A limit statement makes a stronger claim: a working exists for every  . This handout shows how to guarantee that by finding as a formula in .    What a Proof of a Limit Must Show   Limit    means that for every there exists a such that .    To prove a limit statement, we start by assuming we are given as an arbitrary value. We need to state a specific way to find or guarantee we could find , which may depend on , and show using this value of , every value of satisfying must guarantee is true.   Strategy  A proof states the value or method to find as soon as we state we are given the value of . In practice, we have to work backward on scratch paper. We start from the desired output inequality and rewrite it so that the expression appears, usually by factoring. The value is usually multiplied by some value or formula which we need to bound so that we get some multiple of . We choose our value of so that when multiplying by this bound we stay smaller than . Then we return to the actual proof and proceed forward, beginning with , stating , assuming and ending with .     Worked Examples   A Linear Function   Prove .     Scratch work. We want . Simplifying the left side means we want . We will be choosing and know that , which will then be multiplied by 2. This suggests we want .   Let and choose . If , then . Since was arbitrary, the limit statement is true.      A Quadratic Function   Prove .     Scratch work. We want . Factoring gives . The factor is not constant, so we bound it. If we require , then we will work with , then and , so . Then , and we need . This suggests we also need . We meet both of our requirements by choosing .   Let and choose . If , we know that and . Because , we know . Together, we now know . Since was arbitrary, the limit statement is true.       From Proofs to Rules  The two examples above each ended with a formula for in terms of . Such a formula is an - rule : a recipe that takes any tolerance and returns a precision that works. When we know , we know that some - rule exists for .  We will now prove the limits of the simplest functions directly, and then show how the - rules of the pieces build a rule for combinations. This turns the definition of limits into a collection of limit rules.    Limits of Elementary Functions   Limit of a Constant   For any constant , .    Let . Any positive works, so choose . If , then .     Limit of the Identity Function    .    Let and choose . If , then .     Limit of a Linear Function   For constants and , .    Let and choose . If , then .     Continuity  In each of these results the value of the limit is the same as the value of the function at . For the constant function the value is , for the identity function the value is , and for the linear function the value is . This means that these elementary functions are continuous at every point .     Limits of Combinations  In each rule below, assume the limits of the pieces are known, so each piece has its own - rule. The remark after each rule states how to produce a for the combination from those rules, and the proof shows that it works.   Limit of a Scalar Multiple   If and is a constant, then .     Finding  Given , use the - rule for with the tolerance to get .    Let . Because , choose so that if , then . Consequently, .    Buying Snacks   You and a friend are buying snacks. You are supposed to buy of snacks and your friend is supposed to buy of snacks, but prices vary slightly so it is hard to be exact. You agree in advance that you will each stay within of your target. How far away can the total combined cost be from ?    Each of you are going to be spending a value between $2.90 and $3.10. The cheapest scenario is that you each spend $2.90 for a total cost of $5.80. The most expensive scenario results in a total cost of $6.20. The total error can be as large as $0.20.     Triangle Inequality   For any values and , .    In the snack example, let be your cost and be your friend's cost. The agreement says and . The distance of the total from is .   Limit of a Sum   If and , then .     Finding  Given , use the - rule for with the tolerance to get . Use the - rule for with the tolerance to get . The rule for the sum uses .    Let . Because , choose so that if , . Because , choose so that if , . Let . If , then and , so and . By the triangle inequality with and , .    Limit of a Product   If and , then .     Finding  Given , use the - rule for with the tolerance to get . Use the - rule for with the tolerance to get . The rule for the product uses .    Let . We will be rewriting so that we replace one function by its limit at a time: If , then . If we also have , then . Similarly, if , then .  Because , choose so that if , then . Because , choose so that if , then . Let and assume . This guarantees . Consequently, .    Limit of a Reciprocal   If and , then .     Finding  Given , use the - rule for with the tolerance to get .    Let . Because , choose so that whenever .  Now assume . Because , we get using the triangle inequality: , so . In particular , and . Because we also have , .    Limit of a Quotient   If and and , then .     No Need for  This theorem can actually be proved based on earlier rules rather than requiring that we use the - rules for limits because a quotient is the same as a product of with a reciprocal .    Because and , the limit rule for a reciprocal guarantees . Then since and , we can use the limit rule of products to know     "
},
{
  "id": "def-handout-limit",
  "level": "2",
  "url": "handout-limit-proofs.html#def-handout-limit",
  "type": "Definition",
  "number": "40",
  "title": "Limit.",
  "body": " Limit    means that for every there exists a such that .   "
},
{
  "id": "handout-limit-proofs-3-4",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-3-4",
  "type": "Remark",
  "number": "41",
  "title": "Strategy.",
  "body": " Strategy  A proof states the value or method to find as soon as we state we are given the value of . In practice, we have to work backward on scratch paper. We start from the desired output inequality and rewrite it so that the expression appears, usually by factoring. The value is usually multiplied by some value or formula which we need to bound so that we get some multiple of . We choose our value of so that when multiplying by this bound we stay smaller than . Then we return to the actual proof and proceed forward, beginning with , stating , assuming and ending with .  "
},
{
  "id": "ex-handout-limit-linear",
  "level": "2",
  "url": "handout-limit-proofs.html#ex-handout-limit-linear",
  "type": "Example",
  "number": "42",
  "title": "A Linear Function.",
  "body": " A Linear Function   Prove .     Scratch work. We want . Simplifying the left side means we want . We will be choosing and know that , which will then be multiplied by 2. This suggests we want .   Let and choose . If , then . Since was arbitrary, the limit statement is true.    "
},
{
  "id": "ex-handout-limit-quadratic",
  "level": "2",
  "url": "handout-limit-proofs.html#ex-handout-limit-quadratic",
  "type": "Example",
  "number": "43",
  "title": "A Quadratic Function.",
  "body": " A Quadratic Function   Prove .     Scratch work. We want . Factoring gives . The factor is not constant, so we bound it. If we require , then we will work with , then and , so . Then , and we need . This suggests we also need . We meet both of our requirements by choosing .   Let and choose . If , we know that and . Because , we know . Together, we now know . Since was arbitrary, the limit statement is true.    "
},
{
  "id": "handout-limit-proofs-5-2",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-5-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "- rule "
},
{
  "id": "thm-limit-constant",
  "level": "2",
  "url": "handout-limit-proofs.html#thm-limit-constant",
  "type": "Theorem",
  "number": "44",
  "title": "Limit of a Constant.",
  "body": " Limit of a Constant   For any constant , .    Let . Any positive works, so choose . If , then .   "
},
{
  "id": "thm-limit-identity",
  "level": "2",
  "url": "handout-limit-proofs.html#thm-limit-identity",
  "type": "Theorem",
  "number": "45",
  "title": "Limit of the Identity Function.",
  "body": " Limit of the Identity Function    .    Let and choose . If , then .   "
},
{
  "id": "thm-limit-linear",
  "level": "2",
  "url": "handout-limit-proofs.html#thm-limit-linear",
  "type": "Theorem",
  "number": "46",
  "title": "Limit of a Linear Function.",
  "body": " Limit of a Linear Function   For constants and , .    Let and choose . If , then .   "
},
{
  "id": "handout-limit-proofs-6-5",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-6-5",
  "type": "Remark",
  "number": "47",
  "title": "Continuity.",
  "body": " Continuity  In each of these results the value of the limit is the same as the value of the function at . For the constant function the value is , for the identity function the value is , and for the linear function the value is . This means that these elementary functions are continuous at every point .  "
},
{
  "id": "thm-limit-scalar-multiple",
  "level": "2",
  "url": "handout-limit-proofs.html#thm-limit-scalar-multiple",
  "type": "Theorem",
  "number": "48",
  "title": "Limit of a Scalar Multiple.",
  "body": " Limit of a Scalar Multiple   If and is a constant, then .   "
},
{
  "id": "handout-limit-proofs-7-4",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-4",
  "type": "Remark",
  "number": "49",
  "title": "Finding <span class=\"process-math\">\\(\\delta\\)<\/span>.",
  "body": " Finding  Given , use the - rule for with the tolerance to get .  "
},
{
  "id": "handout-limit-proofs-7-5",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-5",
  "type": "Proof",
  "number": "1",
  "title": "",
  "body": " Let . Because , choose so that if , then . Consequently, .  "
},
{
  "id": "ex-handout-snacks",
  "level": "2",
  "url": "handout-limit-proofs.html#ex-handout-snacks",
  "type": "Example",
  "number": "50",
  "title": "Buying Snacks.",
  "body": " Buying Snacks   You and a friend are buying snacks. You are supposed to buy of snacks and your friend is supposed to buy of snacks, but prices vary slightly so it is hard to be exact. You agree in advance that you will each stay within of your target. How far away can the total combined cost be from ?    Each of you are going to be spending a value between $2.90 and $3.10. The cheapest scenario is that you each spend $2.90 for a total cost of $5.80. The most expensive scenario results in a total cost of $6.20. The total error can be as large as $0.20.   "
},
{
  "id": "thm-triangle-inequality",
  "level": "2",
  "url": "handout-limit-proofs.html#thm-triangle-inequality",
  "type": "Theorem",
  "number": "51",
  "title": "Triangle Inequality.",
  "body": " Triangle Inequality   For any values and , .   "
},
{
  "id": "thm-limit-sum",
  "level": "2",
  "url": "handout-limit-proofs.html#thm-limit-sum",
  "type": "Theorem",
  "number": "52",
  "title": "Limit of a Sum.",
  "body": " Limit of a Sum   If and , then .   "
},
{
  "id": "handout-limit-proofs-7-10",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-10",
  "type": "Remark",
  "number": "53",
  "title": "Finding <span class=\"process-math\">\\(\\delta\\)<\/span>.",
  "body": " Finding  Given , use the - rule for with the tolerance to get . Use the - rule for with the tolerance to get . The rule for the sum uses .  "
},
{
  "id": "handout-limit-proofs-7-11",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-11",
  "type": "Proof",
  "number": "2",
  "title": "",
  "body": " Let . Because , choose so that if , . Because , choose so that if , . Let . If , then and , so and . By the triangle inequality with and , .  "
},
{
  "id": "thm-limit-product",
  "level": "2",
  "url": "handout-limit-proofs.html#thm-limit-product",
  "type": "Theorem",
  "number": "54",
  "title": "Limit of a Product.",
  "body": " Limit of a Product   If and , then .   "
},
{
  "id": "handout-limit-proofs-7-13",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-13",
  "type": "Remark",
  "number": "55",
  "title": "Finding <span class=\"process-math\">\\(\\delta\\)<\/span>.",
  "body": " Finding  Given , use the - rule for with the tolerance to get . Use the - rule for with the tolerance to get . The rule for the product uses .  "
},
{
  "id": "handout-limit-proofs-7-14",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-14",
  "type": "Proof",
  "number": "3",
  "title": "",
  "body": " Let . We will be rewriting so that we replace one function by its limit at a time: If , then . If we also have , then . Similarly, if , then .  Because , choose so that if , then . Because , choose so that if , then . Let and assume . This guarantees . Consequently, .  "
},
{
  "id": "thm-limit-reciprocal",
  "level": "2",
  "url": "handout-limit-proofs.html#thm-limit-reciprocal",
  "type": "Theorem",
  "number": "56",
  "title": "Limit of a Reciprocal.",
  "body": " Limit of a Reciprocal   If and , then .   "
},
{
  "id": "handout-limit-proofs-7-16",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-16",
  "type": "Remark",
  "number": "57",
  "title": "Finding <span class=\"process-math\">\\(\\delta\\)<\/span>.",
  "body": " Finding  Given , use the - rule for with the tolerance to get .  "
},
{
  "id": "handout-limit-proofs-7-17",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-17",
  "type": "Proof",
  "number": "4",
  "title": "",
  "body": " Let . Because , choose so that whenever .  Now assume . Because , we get using the triangle inequality: , so . In particular , and . Because we also have , .  "
},
{
  "id": "thm-limit-quotient",
  "level": "2",
  "url": "handout-limit-proofs.html#thm-limit-quotient",
  "type": "Theorem",
  "number": "58",
  "title": "Limit of a Quotient.",
  "body": " Limit of a Quotient   If and and , then .   "
},
{
  "id": "handout-limit-proofs-7-19",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-19",
  "type": "Remark",
  "number": "59",
  "title": "No Need for <span class=\"process-math\">\\(\\delta\\)<\/span>.",
  "body": " No Need for  This theorem can actually be proved based on earlier rules rather than requiring that we use the - rules for limits because a quotient is the same as a product of with a reciprocal .  "
},
{
  "id": "handout-limit-proofs-7-20",
  "level": "2",
  "url": "handout-limit-proofs.html#handout-limit-proofs-7-20",
  "type": "Proof",
  "number": "5",
  "title": "",
  "body": " Because and , the limit rule for a reciprocal guarantees . Then since and , we can use the limit rule of products to know   "
},
{
  "id": "activity-using-limit-rules",
  "level": "1",
  "url": "activity-using-limit-rules.html",
  "type": "Worksheet",
  "number": "",
  "title": "Using Limit Rules",
  "body": " Using Limit Rules   Until now we have found limits from graphs, tables, and algebraic simplification. Proving a limit directly from the epsilon-delta definition is far too slow to do for every formula we meet. Today we learn to justify a limit by listing the limit rules that build it, one step at a time.  The rules below are the only tools we need. Keep this page handy, because every justification today is a list of true limit statements, each with the name of the rule that makes it true.    Section 1: The Limit Rules and Deconstructing a Formula    Elementary Limits      Limit of a Constant Function:       Limit of the Identity Function:       Limit of a Linear Function:         Limits of Combinations  Prior to each limit of combination, we must first know the limits of the parts that are being combined, which we represent as and .    Limit of a Constant Multiple:  .     Limit of a Reciprocal: If , then .     Limit of a Sum:  .     Limit of a Difference:  .     Limit of a Product:  .     Limit of a Quotient: If , then .     Limit of a Continuous Composition: If and is continuous at , then .      We can justify limits without writing epsilon-delta proofs if we use these rules instead. The limits of the elementary functions (constant, identity, and linear) were proved, so we justify such a limit by identifying the elementary function in play and naming the corresponding rule.  All of the more complicated algebraic functions are built from elementary functions by combining them with arithmetic or composition. Powers of the independent variable are repeated multiplication, so they are justified by repeated use of the product rule. We can therefore justify a limit by identifying how the formula is constructed and naming the appropriate limit rules.  Notice that each combination rule requires that we already know the limits of the component parts before we can combine them. In practice we think through a formula starting from its last operation. A logical justification, however, goes the other way: we first list the elementary pieces and then combine them one step at a time.  Our first example is . To begin, we deconstruct the formula by asking what the last operation is, and then doing the same for each piece.     The formula is a sum . Which two formulas are being added? Which of them is a linear function, so that we can use an elementary limit?      The other formula in the sum is . Explain why it is a constant multiple of . What is the constant?      Explain why is a product of two copies of the identity function.      Section 2: Building a Justification for a Sum   A justification is a numbered list of limit statements that we know are true, each followed by the reason. We start from the elementary pieces and work up to the full formula. For we begin with two elementary limits, and then each new step uses results from earlier steps.  Write each step in the form limit statement, then (rule used) . In the combination steps, also name the earlier step numbers that you are combining.      Step 1. Write the limit of the identity function as , and name the rule.       Step 2. Write the limit of the linear formula as , and name the rule.       Step 3. Use the product rule with and and Step 1 to find .       Step 4. Use the constant multiple rule with Step 3 to find .       Step 5. Use the sum rule with from Step 4 and from Step 2 to find .      Section 3: Building a Justification for a Quotient   Now consider . The last operation is a quotient, so we will eventually use the quotient rule.   Check the Denominator  The quotient rule only applies when the limit of the denominator is not zero . Before using the quotient rule, we must write down the limit of the denominator and note that it is nonzero. If it is zero, the quotient rule cannot be used, and we need a different method, such as the factoring and cancelling from the previous activity.      Deconstruct the formula.    The numerator is a product. What are the two factors? Which factor is a linear function, and which is a constant multiple of a power?    The denominator is a difference. Which two formulas are being subtracted? (Hint: group together.) Which of them is linear?        Start the justification with the elementary limits as .     Step 1. The identity function.     Step 2. The linear formula .     Step 3. The linear formula .        Build the limit of the numerator.     Step 4. Find (product rule).     Step 5. Find (constant multiple rule).     Step 6. Find (product rule).         Step 7. Build the limit of the denominator. Use the difference rule with from Step 4 and from Step 3 to find . Is this limit nonzero?       Step 8. Use the quotient rule with Steps 6 and 7 to find the original limit. State the condition on the denominator that lets you use the rule.      Find the limit of the denominator as and as . Can the quotient rule be used for the original fraction at those -values? What would you try instead?      Section 4: Starting from a Given Limit   Sometimes a problem does not give us a formula for every piece. Consider where we are told that .   A Given Limit Is Not a Function Value  We are not saying that . We are not even saying that , since might be undefined at or might have a different value there.  We are simply treating the statement as if it were a new elementary limit that we get to start with, because the problem gave it to us. In a justification, the reason for this step is given .      Deconstruct the formula.    What is the last operation? Name the numerator and the denominator.    The numerator is a product. What are its two factors? Which factor involves a constant multiple of , and which is a sum?    The denominator is a product of two copies of what linear formula?        Start the justification with the limits we get to begin with, as .     Step 1. The limit of . (What is the reason for this step?)     Step 2. The identity function.     Step 3. The linear formula .        Build the limit of the numerator.     Step 4. Find (constant multiple rule with Step 1).     Step 5. Find (product rule with Step 2).     Step 6. Find (sum rule with Step 5 and the constant function).     Step 7. Find (product rule with Steps 4 and 6).         Step 8. Build the limit of the denominator. Use the product rule with Step 3 used for both factors to find . Is this limit nonzero?       Step 9. Use the quotient rule with Steps 7 and 8 to find the original limit. Simplify your answer.      Section 5: Practice with Computer Feedback   Practice justifying limits with similar problems at the web page below. It gives you feedback on your choices of rules as you build each justification.    QR code linking to the limit rules practice web page.          Use this space to record one problem from the practice page and your justification for it.     "
},
{
  "id": "ex-limit-rules-summary",
  "level": "2",
  "url": "activity-using-limit-rules.html#ex-limit-rules-summary",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: The Limit Rules and Deconstructing a Formula.",
  "body": " Section 1: The Limit Rules and Deconstructing a Formula    Elementary Limits      Limit of a Constant Function:       Limit of the Identity Function:       Limit of a Linear Function:         Limits of Combinations  Prior to each limit of combination, we must first know the limits of the parts that are being combined, which we represent as and .    Limit of a Constant Multiple:  .     Limit of a Reciprocal: If , then .     Limit of a Sum:  .     Limit of a Difference:  .     Limit of a Product:  .     Limit of a Quotient: If , then .     Limit of a Continuous Composition: If and is continuous at , then .      We can justify limits without writing epsilon-delta proofs if we use these rules instead. The limits of the elementary functions (constant, identity, and linear) were proved, so we justify such a limit by identifying the elementary function in play and naming the corresponding rule.  All of the more complicated algebraic functions are built from elementary functions by combining them with arithmetic or composition. Powers of the independent variable are repeated multiplication, so they are justified by repeated use of the product rule. We can therefore justify a limit by identifying how the formula is constructed and naming the appropriate limit rules.  Notice that each combination rule requires that we already know the limits of the component parts before we can combine them. In practice we think through a formula starting from its last operation. A logical justification, however, goes the other way: we first list the elementary pieces and then combine them one step at a time.  Our first example is . To begin, we deconstruct the formula by asking what the last operation is, and then doing the same for each piece.     The formula is a sum . Which two formulas are being added? Which of them is a linear function, so that we can use an elementary limit?      The other formula in the sum is . Explain why it is a constant multiple of . What is the constant?      Explain why is a product of two copies of the identity function.    "
},
{
  "id": "ex-limit-rules-sum-example",
  "level": "2",
  "url": "activity-using-limit-rules.html#ex-limit-rules-sum-example",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Building a Justification for a Sum.",
  "body": " Section 2: Building a Justification for a Sum   A justification is a numbered list of limit statements that we know are true, each followed by the reason. We start from the elementary pieces and work up to the full formula. For we begin with two elementary limits, and then each new step uses results from earlier steps.  Write each step in the form limit statement, then (rule used) . In the combination steps, also name the earlier step numbers that you are combining.      Step 1. Write the limit of the identity function as , and name the rule.       Step 2. Write the limit of the linear formula as , and name the rule.       Step 3. Use the product rule with and and Step 1 to find .       Step 4. Use the constant multiple rule with Step 3 to find .       Step 5. Use the sum rule with from Step 4 and from Step 2 to find .    "
},
{
  "id": "ex-limit-rules-quotient-example",
  "level": "2",
  "url": "activity-using-limit-rules.html#ex-limit-rules-quotient-example",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Building a Justification for a Quotient.",
  "body": " Section 3: Building a Justification for a Quotient   Now consider . The last operation is a quotient, so we will eventually use the quotient rule.   Check the Denominator  The quotient rule only applies when the limit of the denominator is not zero . Before using the quotient rule, we must write down the limit of the denominator and note that it is nonzero. If it is zero, the quotient rule cannot be used, and we need a different method, such as the factoring and cancelling from the previous activity.      Deconstruct the formula.    The numerator is a product. What are the two factors? Which factor is a linear function, and which is a constant multiple of a power?    The denominator is a difference. Which two formulas are being subtracted? (Hint: group together.) Which of them is linear?        Start the justification with the elementary limits as .     Step 1. The identity function.     Step 2. The linear formula .     Step 3. The linear formula .        Build the limit of the numerator.     Step 4. Find (product rule).     Step 5. Find (constant multiple rule).     Step 6. Find (product rule).         Step 7. Build the limit of the denominator. Use the difference rule with from Step 4 and from Step 3 to find . Is this limit nonzero?       Step 8. Use the quotient rule with Steps 6 and 7 to find the original limit. State the condition on the denominator that lets you use the rule.      Find the limit of the denominator as and as . Can the quotient rule be used for the original fraction at those -values? What would you try instead?    "
},
{
  "id": "ex-limit-rules-given-example",
  "level": "2",
  "url": "activity-using-limit-rules.html#ex-limit-rules-given-example",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Starting from a Given Limit.",
  "body": " Section 4: Starting from a Given Limit   Sometimes a problem does not give us a formula for every piece. Consider where we are told that .   A Given Limit Is Not a Function Value  We are not saying that . We are not even saying that , since might be undefined at or might have a different value there.  We are simply treating the statement as if it were a new elementary limit that we get to start with, because the problem gave it to us. In a justification, the reason for this step is given .      Deconstruct the formula.    What is the last operation? Name the numerator and the denominator.    The numerator is a product. What are its two factors? Which factor involves a constant multiple of , and which is a sum?    The denominator is a product of two copies of what linear formula?        Start the justification with the limits we get to begin with, as .     Step 1. The limit of . (What is the reason for this step?)     Step 2. The identity function.     Step 3. The linear formula .        Build the limit of the numerator.     Step 4. Find (constant multiple rule with Step 1).     Step 5. Find (product rule with Step 2).     Step 6. Find (sum rule with Step 5 and the constant function).     Step 7. Find (product rule with Steps 4 and 6).         Step 8. Build the limit of the denominator. Use the product rule with Step 3 used for both factors to find . Is this limit nonzero?       Step 9. Use the quotient rule with Steps 7 and 8 to find the original limit. Simplify your answer.    "
},
{
  "id": "ex-limit-rules-practice",
  "level": "2",
  "url": "activity-using-limit-rules.html#ex-limit-rules-practice",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "Section 5: Practice with Computer Feedback.",
  "body": " Section 5: Practice with Computer Feedback   Practice justifying limits with similar problems at the web page below. It gives you feedback on your choices of rules as you build each justification.    QR code linking to the limit rules practice web page.          Use this space to record one problem from the practice page and your justification for it.    "
},
{
  "id": "activity-intro-derivative",
  "level": "1",
  "url": "activity-intro-derivative.html",
  "type": "Worksheet",
  "number": "",
  "title": "Tangent Lines and the Derivative",
  "body": " Tangent Lines and the Derivative   A line has one slope, and that slope is the same everywhere along it. A curved graph is different: it is steeper in some places and shallower in others, and sometimes it is perfectly horizontal. So the slope of the graph only makes sense for each particular point.  In this activity we measure the slope of a graph at a point by drawing a tangent line there. Then we collect those slopes into a brand new function, one that takes an -value and reports how steep the graph is at that -value. This new function is the central object of the rest of the course.    Section 1: Zooming in on a curve   Imagine zooming in on a smooth curve at one of its points. The closer we look, the straighter the curve appears. The line that the curve turns into is the line we want.   Tangent Line  A tangent line to the graph of at is a line that passes through the point and that looks like the graph of when we zoom in close enough to that point.   The following three views are centered at the same point on a graph. The solid curve is the graph of . The dashed line is the tangent line at that point. Each view is zoomed in more than the one before it.   Zooming in on a graph at    Window width 3   A square view of a solid curve and a dashed line crossing at a dot in the center. The curve bends noticeably away from the dashed line toward both edges of the view.      Window width 1.2   A square view of a solid curve and a dashed line crossing at a dot in the center. The curve stays close to the dashed line and separates only slightly near the edges.      Window width 0.2   A square view of a solid curve and a dashed line crossing at a dot in the center. The curve and the dashed line are on top of each other and cannot be told apart.          Describe what happens to the solid curve compared to the dashed line as we zoom in. Why is the dashed line a good description of the graph near the dot, but only when we are zoomed in?      In the views above, is the slope of the tangent line positive, negative, or zero? How can you tell without any numbers on the axes?      Section 2: Tangent slopes along a graph   Here is the graph of a function shown for . The dots mark the points where is , , , , , , and . Each grid square is 1 unit wide and 1 unit tall, with lighter lines halfway between.   The graph of   A smooth W-shaped graph for x from -4 to 4 on a grid. It has a local minimum at the point (-3,-4), rises to a local maximum at (0,0), and falls to a second local minimum at (3,-4). Dots mark the points at x = -4, -3, -1.5, 0, 1.5, 3, and 4, with y-values about -1.58, -4, -1.75, 0, -1.75, -4, and about -1.58.     We will measure the slope of the tangent line at each dot, record the slopes in a table, and then plot them. Estimates are fine. Use a straightedge and draw each tangent line so that it matches the graph as closely as possible at its dot.   Estimated slopes of tangent lines of              Slope               Find the dots where the tangent line is horizontal. Draw those tangent lines on and record their slopes in the table. What is the slope of any horizontal line?      Draw the tangent lines at and on . These dots are close to the inflection points of , where the graph switches from bending one way to bending the other and is as steep as it gets between the horizontal tangents. Pick two points on each tangent line you drew, use rise over run to estimate its slope, and record the slopes in the table.      Draw the tangent lines at the two end dots, and . Estimate their slopes and record them in the table. How do these slopes compare with the ones at ?      Plot the seven points from your table on the axes below. Then sketch a smooth curve through them, ending at and .   Axes for the slope of the tangent line   Blank axes on a grid for x from -4 to 4 and for slope values from -6 to 6. The horizontal scale matches the graph of f(x).         Section 3: The derivative function   The curve you just sketched takes each -value and reports the slope of the tangent line to the graph of at that -value. That makes it a function in its own right, and it has a name.   The Derivative  The derivative of is the function (read prime of ) whose output at each is the slope of the tangent line to the graph of at the point . In particular, the graph of has a horizontal tangent line at exactly when .  When we learned about the concavity of , we discussed the idea that is concave up when the slope is increasing. That is, must increase on any interval where is concave up. Similarly, must decrease on any interval where is concave down. Consequently, inflection points of correspond to turning points for , where switches between increasing and decreasing.   The input of is a position along the graph of , and its output is a slope. Read as the slope of the tangent line to at . Keep the two functions apart: is a height and is a slope.     Find the -values where your sketch of crosses the -axis. Where do those -values show up on the graph of ? Explain the connection.      Use your sketch of to estimate and . Write what each value tells you about the graph of .      Section 4: When a tangent line does not exist   A tangent line to at needs two things. There must be a point for the line to pass through, and the graph must look like a line when we zoom in. Here we study a graph with a point that is present but where the graph never looks like a line.   The graph of   A graph made of two parabola arcs that meet at a sharp corner at the point (0,2). For x from -3 to 0 the graph is part of a downward-opening parabola with its peak at (-1,3), falling from (-3,-1) up to the peak and back down to (0,2). For x from 0 to 4 the graph rises from the corner, reaches a peak at (2,4), and falls to (4,2).     The graph has a sharp corner at . No matter how far we zoom in on a corner, it still looks like a corner and never like a single line. The pieces on either side do each look like a line, though, so we can still ask about the slope that each side is heading toward. We write for the slope of the tangent line to the piece of the graph immediately to the left of , and for the slope of the tangent line to the piece immediately to the right.     On , draw the tangent line to the left piece of the graph at the point , and the tangent line to the right piece at the same point. Estimate their slopes and complete the statements.       Is there a single number that can be the slope of the tangent line to at ? Explain why does not exist even though does.      Sketch for on the axes below. Use the horizontal tangent lines to place the zeros of . Estimate the slope at and at . At , mark the two one-sided values from above with open points.   Axes for the slope of the tangent line to   Blank axes on a grid for x from -3 to 4 and for slope values from -4 to 4. The horizontal scale matches the graph of g(x).        "
},
{
  "id": "ex-derivative-tangent",
  "level": "2",
  "url": "activity-intro-derivative.html#ex-derivative-tangent",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Zooming in on a curve.",
  "body": " Section 1: Zooming in on a curve   Imagine zooming in on a smooth curve at one of its points. The closer we look, the straighter the curve appears. The line that the curve turns into is the line we want.   Tangent Line  A tangent line to the graph of at is a line that passes through the point and that looks like the graph of when we zoom in close enough to that point.   The following three views are centered at the same point on a graph. The solid curve is the graph of . The dashed line is the tangent line at that point. Each view is zoomed in more than the one before it.   Zooming in on a graph at    Window width 3   A square view of a solid curve and a dashed line crossing at a dot in the center. The curve bends noticeably away from the dashed line toward both edges of the view.      Window width 1.2   A square view of a solid curve and a dashed line crossing at a dot in the center. The curve stays close to the dashed line and separates only slightly near the edges.      Window width 0.2   A square view of a solid curve and a dashed line crossing at a dot in the center. The curve and the dashed line are on top of each other and cannot be told apart.          Describe what happens to the solid curve compared to the dashed line as we zoom in. Why is the dashed line a good description of the graph near the dot, but only when we are zoomed in?      In the views above, is the slope of the tangent line positive, negative, or zero? How can you tell without any numbers on the axes?    "
},
{
  "id": "ex-derivative-slopes",
  "level": "2",
  "url": "activity-intro-derivative.html#ex-derivative-slopes",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Tangent slopes along a graph.",
  "body": " Section 2: Tangent slopes along a graph   Here is the graph of a function shown for . The dots mark the points where is , , , , , , and . Each grid square is 1 unit wide and 1 unit tall, with lighter lines halfway between.   The graph of   A smooth W-shaped graph for x from -4 to 4 on a grid. It has a local minimum at the point (-3,-4), rises to a local maximum at (0,0), and falls to a second local minimum at (3,-4). Dots mark the points at x = -4, -3, -1.5, 0, 1.5, 3, and 4, with y-values about -1.58, -4, -1.75, 0, -1.75, -4, and about -1.58.     We will measure the slope of the tangent line at each dot, record the slopes in a table, and then plot them. Estimates are fine. Use a straightedge and draw each tangent line so that it matches the graph as closely as possible at its dot.   Estimated slopes of tangent lines of              Slope               Find the dots where the tangent line is horizontal. Draw those tangent lines on and record their slopes in the table. What is the slope of any horizontal line?      Draw the tangent lines at and on . These dots are close to the inflection points of , where the graph switches from bending one way to bending the other and is as steep as it gets between the horizontal tangents. Pick two points on each tangent line you drew, use rise over run to estimate its slope, and record the slopes in the table.      Draw the tangent lines at the two end dots, and . Estimate their slopes and record them in the table. How do these slopes compare with the ones at ?      Plot the seven points from your table on the axes below. Then sketch a smooth curve through them, ending at and .   Axes for the slope of the tangent line   Blank axes on a grid for x from -4 to 4 and for slope values from -6 to 6. The horizontal scale matches the graph of f(x).       "
},
{
  "id": "ex-derivative-naming",
  "level": "2",
  "url": "activity-intro-derivative.html#ex-derivative-naming",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: The derivative function.",
  "body": " Section 3: The derivative function   The curve you just sketched takes each -value and reports the slope of the tangent line to the graph of at that -value. That makes it a function in its own right, and it has a name.   The Derivative  The derivative of is the function (read prime of ) whose output at each is the slope of the tangent line to the graph of at the point . In particular, the graph of has a horizontal tangent line at exactly when .  When we learned about the concavity of , we discussed the idea that is concave up when the slope is increasing. That is, must increase on any interval where is concave up. Similarly, must decrease on any interval where is concave down. Consequently, inflection points of correspond to turning points for , where switches between increasing and decreasing.   The input of is a position along the graph of , and its output is a slope. Read as the slope of the tangent line to at . Keep the two functions apart: is a height and is a slope.     Find the -values where your sketch of crosses the -axis. Where do those -values show up on the graph of ? Explain the connection.      Use your sketch of to estimate and . Write what each value tells you about the graph of .    "
},
{
  "id": "ex-derivative-corner",
  "level": "2",
  "url": "activity-intro-derivative.html#ex-derivative-corner",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: When a tangent line does not exist.",
  "body": " Section 4: When a tangent line does not exist   A tangent line to at needs two things. There must be a point for the line to pass through, and the graph must look like a line when we zoom in. Here we study a graph with a point that is present but where the graph never looks like a line.   The graph of   A graph made of two parabola arcs that meet at a sharp corner at the point (0,2). For x from -3 to 0 the graph is part of a downward-opening parabola with its peak at (-1,3), falling from (-3,-1) up to the peak and back down to (0,2). For x from 0 to 4 the graph rises from the corner, reaches a peak at (2,4), and falls to (4,2).     The graph has a sharp corner at . No matter how far we zoom in on a corner, it still looks like a corner and never like a single line. The pieces on either side do each look like a line, though, so we can still ask about the slope that each side is heading toward. We write for the slope of the tangent line to the piece of the graph immediately to the left of , and for the slope of the tangent line to the piece immediately to the right.     On , draw the tangent line to the left piece of the graph at the point , and the tangent line to the right piece at the same point. Estimate their slopes and complete the statements.       Is there a single number that can be the slope of the tangent line to at ? Explain why does not exist even though does.      Sketch for on the axes below. Use the horizontal tangent lines to place the zeros of . Estimate the slope at and at . At , mark the two one-sided values from above with open points.   Axes for the slope of the tangent line to   Blank axes on a grid for x from -3 to 4 and for slope values from -4 to 4. The horizontal scale matches the graph of g(x).       "
},
{
  "id": "activity-polynomial-derivative",
  "level": "1",
  "url": "activity-polynomial-derivative.html",
  "type": "Worksheet",
  "number": "",
  "title": "Derivatives of Polynomials and Critical Points",
  "body": " Derivatives of Polynomials and Critical Points   Last time we defined the derivative as the function whose output at each -value is the slope of the tangent line to the graph of . We found it by drawing tangent lines and estimating slopes, which is slow and imprecise.  Today we use technology to look for patterns in the derivatives of polynomials, and we state those patterns as rules that give exact formulas. Then we use the formulas to find the -values where the graph of has a horizontal tangent line.    Section 1: Observing derivatives in Desmos   Open the Desmos graphing calculator at and follow these steps.   On line 1, enter f(x)=mx+b . When Desmos offers to add sliders, choose all .  On line 2, enter f'(x) . Desmos graphs the derivative of for you. (Type the apostrophe next to the Enter key.)  Turn on both graphs and zoom out until you can see the overall shape of each.   Keep the graph of and the graph of in mind as two different functions. The first reports heights and the second reports slopes of the first.   Derivatives observed in Desmos                            Move the sliders for and and watch the graph of . What formula describes for ? Record it in , and explain why this makes sense for the graph of a line.      Change line 1 to f(x)=x^2 , then f(x)=x^3 , then f(x)=x^4 . For each one, use the graph of to decide what its formula is, and record it in . To check a guess, enter it on line 3 (for example g(x)=2x ) and see whether its graph lands exactly on the graph of .       Compare the degree of each in the table with the degree of its derivative . What do you notice?  Make a conjecture: if , then . Predict for and check your prediction in Desmos.       Your conjecture is only about on its own. Predict, then check in Desmos, the derivative of each function below.       In words, what happens to a coefficient, to an added constant, and to a sum of terms when we take the derivative?      Section 2: Derivative formulas   Taking a derivative is an operation we perform on a formula, just as taking a limit is. We give it an operator symbol.   The Differentiation Operator  The notation means the derivative of the formula with respect to . If is a function, then . The operator acts on a formula, so we can use it without giving the formula a function name.   What you saw in Desmos can be stated as rules. These are observed patterns for now. We will prove them once we have the definition of the derivative.   The Power Rule  For any positive integer , . In particular . For a constant , the graph of is a horizontal line, so .    The Sum Rule and the Constant Multiple Rule  Let and be formulas and let be a constant. . Subtraction is covered by these two rules, since .  We often use both the sum and constant multiple rules in a single step. When combined, it is often called the linearity of the derivative. Suppose and are any constants and and represent formulas:      Together, these let us differentiate any polynomial one term at a time. . With practice you will skip the middle line and write the answer directly. Notice that the degree of the polynomial dropped by one, as you observed.                             The rules above do not tell us how to differentiate a product of two formulas. What must you do to the formula first?      Let .   Find .  Compute and . Write a formula for the tangent line of at each point.       Section 3: Critical points   In the last task you found that , so the graph of has a horizontal tangent line at . The -values where the slope is zero, or where there is no slope exists, are the places where the behavior of a graph can change direction. We give them a name.   Critical Points  A critical point of is an -value in the domain of where either or does not exist.   The graph with the corner from last class has a critical point at its corner, because the tangent line does not exist there. For a polynomial, however, is again a polynomial, so it exists for every . That means the critical points of a polynomial are exactly the roots of .   Finding Critical Points of a Polynomial    Compute using the derivative rules.  Factor completely. Pull out the greatest common factor first, including any constant, and then factor what remains.  A product is zero only when one of its factors is zero. Set each factor containing equal to zero and solve.  A constant factor is never zero, so it adds no roots.  If a quadratic factor does not factor, use the quadratic formula.      For we found , and so . The critical points of are and . Keep the factored form of . Next we will use it to decide where is positive and negative.  For each function below, answer the following.  Find .  Factor completely.  Solve and list the critical points of .                               After pulling out the common factor, the remaining quadratic does not factor with integers. Use the quadratic formula to find its roots.         How many critical points does have? What does that tell you about the tangent lines to its graph?      Section 4: More Practice with Computer Feedback   Practice computing derivatives of polynomials and other algebraic formulas with similar problems at the web page below.    QR code linking to the derivative practice web page.          Use this space to record one problem from the practice page and your work on it.     "
},
{
  "id": "ex-polyderiv-observe",
  "level": "2",
  "url": "activity-polynomial-derivative.html#ex-polyderiv-observe",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Observing derivatives in Desmos.",
  "body": " Section 1: Observing derivatives in Desmos   Open the Desmos graphing calculator at and follow these steps.   On line 1, enter f(x)=mx+b . When Desmos offers to add sliders, choose all .  On line 2, enter f'(x) . Desmos graphs the derivative of for you. (Type the apostrophe next to the Enter key.)  Turn on both graphs and zoom out until you can see the overall shape of each.   Keep the graph of and the graph of in mind as two different functions. The first reports heights and the second reports slopes of the first.   Derivatives observed in Desmos                            Move the sliders for and and watch the graph of . What formula describes for ? Record it in , and explain why this makes sense for the graph of a line.      Change line 1 to f(x)=x^2 , then f(x)=x^3 , then f(x)=x^4 . For each one, use the graph of to decide what its formula is, and record it in . To check a guess, enter it on line 3 (for example g(x)=2x ) and see whether its graph lands exactly on the graph of .       Compare the degree of each in the table with the degree of its derivative . What do you notice?  Make a conjecture: if , then . Predict for and check your prediction in Desmos.       Your conjecture is only about on its own. Predict, then check in Desmos, the derivative of each function below.       In words, what happens to a coefficient, to an added constant, and to a sum of terms when we take the derivative?    "
},
{
  "id": "ex-polyderiv-rules",
  "level": "2",
  "url": "activity-polynomial-derivative.html#ex-polyderiv-rules",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Derivative formulas.",
  "body": " Section 2: Derivative formulas   Taking a derivative is an operation we perform on a formula, just as taking a limit is. We give it an operator symbol.   The Differentiation Operator  The notation means the derivative of the formula with respect to . If is a function, then . The operator acts on a formula, so we can use it without giving the formula a function name.   What you saw in Desmos can be stated as rules. These are observed patterns for now. We will prove them once we have the definition of the derivative.   The Power Rule  For any positive integer , . In particular . For a constant , the graph of is a horizontal line, so .    The Sum Rule and the Constant Multiple Rule  Let and be formulas and let be a constant. . Subtraction is covered by these two rules, since .  We often use both the sum and constant multiple rules in a single step. When combined, it is often called the linearity of the derivative. Suppose and are any constants and and represent formulas:      Together, these let us differentiate any polynomial one term at a time. . With practice you will skip the middle line and write the answer directly. Notice that the degree of the polynomial dropped by one, as you observed.                             The rules above do not tell us how to differentiate a product of two formulas. What must you do to the formula first?      Let .   Find .  Compute and . Write a formula for the tangent line of at each point.     "
},
{
  "id": "ex-polyderiv-critical",
  "level": "2",
  "url": "activity-polynomial-derivative.html#ex-polyderiv-critical",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Critical points.",
  "body": " Section 3: Critical points   In the last task you found that , so the graph of has a horizontal tangent line at . The -values where the slope is zero, or where there is no slope exists, are the places where the behavior of a graph can change direction. We give them a name.   Critical Points  A critical point of is an -value in the domain of where either or does not exist.   The graph with the corner from last class has a critical point at its corner, because the tangent line does not exist there. For a polynomial, however, is again a polynomial, so it exists for every . That means the critical points of a polynomial are exactly the roots of .   Finding Critical Points of a Polynomial    Compute using the derivative rules.  Factor completely. Pull out the greatest common factor first, including any constant, and then factor what remains.  A product is zero only when one of its factors is zero. Set each factor containing equal to zero and solve.  A constant factor is never zero, so it adds no roots.  If a quadratic factor does not factor, use the quadratic formula.      For we found , and so . The critical points of are and . Keep the factored form of . Next we will use it to decide where is positive and negative.  For each function below, answer the following.  Find .  Factor completely.  Solve and list the critical points of .                               After pulling out the common factor, the remaining quadratic does not factor with integers. Use the quadratic formula to find its roots.         How many critical points does have? What does that tell you about the tangent lines to its graph?    "
},
{
  "id": "ex-polyderiv-practice-web",
  "level": "2",
  "url": "activity-polynomial-derivative.html#ex-polyderiv-practice-web",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: More Practice with Computer Feedback.",
  "body": " Section 4: More Practice with Computer Feedback   Practice computing derivatives of polynomials and other algebraic formulas with similar problems at the web page below.    QR code linking to the derivative practice web page.          Use this space to record one problem from the practice page and your work on it.    "
},
{
  "id": "activity-velocity-acceleration",
  "level": "1",
  "url": "activity-velocity-acceleration.html",
  "type": "Worksheet",
  "number": "",
  "title": "Velocity, Acceleration, and Concavity",
  "body": " Velocity, Acceleration, and Concavity   So far we have thought of the derivative graphically, as the slope of the tangent line to the graph of . A slope computes the ratio of a change in the output to a change in the input, which means it measures how fast the output is changing with respect to the input. In this activity we give the derivative a physical meaning in the setting of motion, where a rate of change is its own measurable quantity (velocity).  Because the derivative (velocity) is itself a measurable function of time, we can talk about its derivative. That gives us a way to describe how the slope itself is changing, which is exactly what concavity means. Throughout this activity, we allow the time to be any real number, where negative values mean times before the clock was started.    Section 1: Rate of change as velocity   Suppose an object moves along a straight line, such as a road or a number line. It could be horizontal like a track or vertical like a ball thrown up into the air. Let measure the object's position at time . The slope of the graph of gives the rate of change in position with respect to the change in time. If position is measured in meters and time in seconds, then the slope has units of meters per second. That should be a familiar kind of quantity.   Velocity  If is the position of an object at time , then the derivative is the velocity of the object. Graphically, gives the slope of the graph of at each value . Physically, is the rate of change of position, with units of distance per unit of time.   Velocity has a sign, and the sign tells us the direction of motion. If is positive, then the object is moving toward the positive direction, so is increasing. If is negative, then the position is decreasing and the object is moving in the negative direction. If , then the object is instantaneously not moving in either direction. This typically corresponds to a critical point of position where it might change direction.     A cyclist rides along a straight road. Let be the cyclist's distance in meters east of a signpost, seconds after a stopwatch is started.   What are the units of ?  Suppose . Describe in words what the cyclist is doing at .  Suppose . What can you say about the cyclist at ?       Section 2: Direction of motion   We can use critical points and sign analysis, as we did when we studied graph behavior, to find the intervals of time on which the position is increasing and decreasing.   Direction of Motion from the Velocity    Compute the velocity .  Factor completely and solve . These are the critical points of , where the object is momentarily at rest.  Use sign analysis of on the intervals between the critical points.  On intervals where , the position is increasing. On intervals where , the position is decreasing.     For each position function below, with in meters and in seconds, answer the following.  Find the velocity .  Factor completely and solve . Use the quadratic formula if the quadratic factor does not factor.  Use sign analysis to find the intervals where is positive and where it is negative.  State the intervals where is increasing and where it is decreasing, and describe the direction of motion on each interval in words.                     Section 3: Acceleration and the second derivative   The velocity is itself a function of time, so it has a derivative too. The rate of change of velocity measures the change in velocity per unit of time. With velocity in meters per second and time in seconds, its units are meters per second per second, written m\/s .   Acceleration and the Second Derivative  The rate of change of velocity is called the acceleration of the object: . In calculus, the derivative of a derivative is called the second derivative . Since , acceleration is the second derivative of position with respect to time, . The number of primes tells us how many derivatives have been taken.   We can apply the same tools to velocity that we applied to position. The solutions of are the critical points of the velocity. Sign analysis of tells us where is increasing (where ) and where is decreasing (where ).   Note: Velocity has a sign that depends on the direction of motion. So is increasing means that the value of moves to the right on the number line, as when it goes from to or from to . It is not about getting faster or slower. For example, a velocity that goes from to is decreasing, even though the object is moving faster.  Suppose an object has velocity meters per second.      Factor and solve .  On what intervals is positive? On what intervals is it negative?  What does this tell you about how the position is changing on each interval?        Find the acceleration , and solve to find the critical points of the velocity.  Use sign analysis of to find the intervals where is increasing and where it is decreasing.  What does this tell you about how the position is changing on each interval? Remember that is the slope of the graph of , and describe what is happening to that slope.       Section 4: Concavity and sketching position from velocity   In the last task you described how the slope of the graph of was changing. That is the idea behind concavity, and it applies to any function, not just to position.   Concavity and the Second Derivative  Concavity is defined by how the slope is changing. A function is concave up on an interval if the derivative is increasing on that interval. A function is concave down on an interval if the derivative is decreasing on that interval.  Because is what we use to find where is increasing or decreasing, sign analysis of determines the concavity:   If is positive on an interval, then is concave up on the interval.  If is negative on an interval, then is concave down on the interval.   A point where the concavity changes is an inflection point, so it occurs where changes sign.   For position, is the acceleration. Together, the sign of the velocity and the sign of the acceleration describe the full shape of the graph of .  For each velocity function below, sketch a graph of the position by following these steps.   Use sign analysis of to find the intervals where is increasing and decreasing.  Find and use sign analysis to find the intervals where is concave up and concave down.  Record both results on number lines with the break points marked, as in the charts from the graph behavior activity.  Sketch so that it has all of the behavior on your number lines. Velocity only tells us how position changes, so assume .  Mark and label each local maximum, local minimum, and inflection point on your sketch, and state the -value where each occurs.         You already did most of the sign analysis for this velocity in Section 3.         Start by pulling out the common factor in . To solve , isolate and take square roots.     "
},
{
  "id": "ex-motion-velocity",
  "level": "2",
  "url": "activity-velocity-acceleration.html#ex-motion-velocity",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Rate of change as velocity.",
  "body": " Section 1: Rate of change as velocity   Suppose an object moves along a straight line, such as a road or a number line. It could be horizontal like a track or vertical like a ball thrown up into the air. Let measure the object's position at time . The slope of the graph of gives the rate of change in position with respect to the change in time. If position is measured in meters and time in seconds, then the slope has units of meters per second. That should be a familiar kind of quantity.   Velocity  If is the position of an object at time , then the derivative is the velocity of the object. Graphically, gives the slope of the graph of at each value . Physically, is the rate of change of position, with units of distance per unit of time.   Velocity has a sign, and the sign tells us the direction of motion. If is positive, then the object is moving toward the positive direction, so is increasing. If is negative, then the position is decreasing and the object is moving in the negative direction. If , then the object is instantaneously not moving in either direction. This typically corresponds to a critical point of position where it might change direction.     A cyclist rides along a straight road. Let be the cyclist's distance in meters east of a signpost, seconds after a stopwatch is started.   What are the units of ?  Suppose . Describe in words what the cyclist is doing at .  Suppose . What can you say about the cyclist at ?     "
},
{
  "id": "ex-motion-direction",
  "level": "2",
  "url": "activity-velocity-acceleration.html#ex-motion-direction",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Direction of motion.",
  "body": " Section 2: Direction of motion   We can use critical points and sign analysis, as we did when we studied graph behavior, to find the intervals of time on which the position is increasing and decreasing.   Direction of Motion from the Velocity    Compute the velocity .  Factor completely and solve . These are the critical points of , where the object is momentarily at rest.  Use sign analysis of on the intervals between the critical points.  On intervals where , the position is increasing. On intervals where , the position is decreasing.     For each position function below, with in meters and in seconds, answer the following.  Find the velocity .  Factor completely and solve . Use the quadratic formula if the quadratic factor does not factor.  Use sign analysis to find the intervals where is positive and where it is negative.  State the intervals where is increasing and where it is decreasing, and describe the direction of motion on each interval in words.                   "
},
{
  "id": "ex-motion-acceleration",
  "level": "2",
  "url": "activity-velocity-acceleration.html#ex-motion-acceleration",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Acceleration and the second derivative.",
  "body": " Section 3: Acceleration and the second derivative   The velocity is itself a function of time, so it has a derivative too. The rate of change of velocity measures the change in velocity per unit of time. With velocity in meters per second and time in seconds, its units are meters per second per second, written m\/s .   Acceleration and the Second Derivative  The rate of change of velocity is called the acceleration of the object: . In calculus, the derivative of a derivative is called the second derivative . Since , acceleration is the second derivative of position with respect to time, . The number of primes tells us how many derivatives have been taken.   We can apply the same tools to velocity that we applied to position. The solutions of are the critical points of the velocity. Sign analysis of tells us where is increasing (where ) and where is decreasing (where ).   Note: Velocity has a sign that depends on the direction of motion. So is increasing means that the value of moves to the right on the number line, as when it goes from to or from to . It is not about getting faster or slower. For example, a velocity that goes from to is decreasing, even though the object is moving faster.  Suppose an object has velocity meters per second.      Factor and solve .  On what intervals is positive? On what intervals is it negative?  What does this tell you about how the position is changing on each interval?        Find the acceleration , and solve to find the critical points of the velocity.  Use sign analysis of to find the intervals where is increasing and where it is decreasing.  What does this tell you about how the position is changing on each interval? Remember that is the slope of the graph of , and describe what is happening to that slope.     "
},
{
  "id": "ex-motion-concavity",
  "level": "2",
  "url": "activity-velocity-acceleration.html#ex-motion-concavity",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Concavity and sketching position from velocity.",
  "body": " Section 4: Concavity and sketching position from velocity   In the last task you described how the slope of the graph of was changing. That is the idea behind concavity, and it applies to any function, not just to position.   Concavity and the Second Derivative  Concavity is defined by how the slope is changing. A function is concave up on an interval if the derivative is increasing on that interval. A function is concave down on an interval if the derivative is decreasing on that interval.  Because is what we use to find where is increasing or decreasing, sign analysis of determines the concavity:   If is positive on an interval, then is concave up on the interval.  If is negative on an interval, then is concave down on the interval.   A point where the concavity changes is an inflection point, so it occurs where changes sign.   For position, is the acceleration. Together, the sign of the velocity and the sign of the acceleration describe the full shape of the graph of .  For each velocity function below, sketch a graph of the position by following these steps.   Use sign analysis of to find the intervals where is increasing and decreasing.  Find and use sign analysis to find the intervals where is concave up and concave down.  Record both results on number lines with the break points marked, as in the charts from the graph behavior activity.  Sketch so that it has all of the behavior on your number lines. Velocity only tells us how position changes, so assume .  Mark and label each local maximum, local minimum, and inflection point on your sketch, and state the -value where each occurs.         You already did most of the sign analysis for this velocity in Section 3.         Start by pulling out the common factor in . To solve , isolate and take square roots.    "
},
{
  "id": "activity-polynomial-antiderivative",
  "level": "1",
  "url": "activity-polynomial-antiderivative.html",
  "type": "Worksheet",
  "number": "",
  "title": "Antiderivatives of Polynomials",
  "body": " Antiderivatives of Polynomials   The derivative operator takes a function as its input and produces the derivative function . If we know an object's position as a function of time , we can find a formula for its velocity , and then a formula for its acceleration .  Inverse operations are a major idea in mathematics, so we ask about the reverse process. If we know the derivative, can we find the original function? Knowing the acceleration, can we recover the velocity, and then the position? Today we learn to do this for polynomials.    Section 1: Running the derivative backward   Finding a derivative follows a set of rules, and each rule can be run in reverse. We start by trying to undo a derivative with guess and check.     Find the derivative of each function.       Suppose someone tells you only that . Can you tell which function they started with? Explain.      For each formula, find a function whose derivative is that formula. Check each guess by taking its derivative.           Compare each formula in the previous task with the function you found for it. What happened to the exponent of ? What happened to the coefficient? (For part c, remember that .)      Section 2: The antiderivative of a polynomial    Antiderivative  A function is an antiderivative of if .  The derivative of a constant is , so if is an antiderivative of , then so is for any constant . That is why you could not pin down in the first task. We cannot speak of the antiderivative, so we write the whole family of antiderivatives with an arbitrary constant : .   The symbol is the reverse of . (Later courses write this same operation as .) To find the rule for a single term, we compare what the derivative does to with what the antiderivative must do to undo it. The derivative performs three steps, and the antiderivative reverses each one, in reverse order.   Differentiating and antidifferentiating   A flow chart with two rows of boxes. The top row, labeled derivative, starts with a x to the n, then step 1 keep the constant a, step 2 multiply by the power n, step 3 lower the power of x from n to n minus 1, and ends with a n x to the n minus 1. The bottom row, labeled antiderivative, starts with a x to the n, then step 3 prime raise the power of x from n to n plus 1, step 2 prime divide by the new power n plus 1, step 1 prime keep the constant a, and ends with a over n plus 1 times x to the n plus 1, plus C.      The Power Rule for Antiderivatives  For a constant and a power , . Step is the constant multiple rule, and the sum rule lets us work one term at a time. We add a single at the end, since a sum of constants is again an arbitrary constant. A constant term is a power with , so .    Checking an Antiderivative  If , check your work by computing and verifying that it matches . The disappears when you differentiate.   Here is an example, with its check. .  Find each antiderivative, and check each answer by differentiating.                             We have no rule for a product, so what must you do to the formula first?      Section 3: Finding a particular antiderivative   Sometimes we know the formula for and also one specific value of , such as at a particular . The general antiderivative could have any constant added, but the data point singles out the one constant that matches.   Finding a Particular Antiderivative    Find the general antiderivative , keeping the symbol in the formula.  Evaluate the formula at , with still present, to get .  Set equal to the known value of , and solve the equation for .  Write the final formula for using that particular value of .      Example. Find if and . . Notice that is not the given value . The data value is , which is the whole formula evaluated at , and is only one piece of it. As a check, .     Find if and .      Find if and .      An object moves along a line with velocity meters per second. At time seconds, its position is meters.   Find the position function .  Where is the object at time seconds?      "
},
{
  "id": "ex-antideriv-explore",
  "level": "2",
  "url": "activity-polynomial-antiderivative.html#ex-antideriv-explore",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Running the derivative backward.",
  "body": " Section 1: Running the derivative backward   Finding a derivative follows a set of rules, and each rule can be run in reverse. We start by trying to undo a derivative with guess and check.     Find the derivative of each function.       Suppose someone tells you only that . Can you tell which function they started with? Explain.      For each formula, find a function whose derivative is that formula. Check each guess by taking its derivative.           Compare each formula in the previous task with the function you found for it. What happened to the exponent of ? What happened to the coefficient? (For part c, remember that .)    "
},
{
  "id": "ex-antideriv-rule",
  "level": "2",
  "url": "activity-polynomial-antiderivative.html#ex-antideriv-rule",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: The antiderivative of a polynomial.",
  "body": " Section 2: The antiderivative of a polynomial    Antiderivative  A function is an antiderivative of if .  The derivative of a constant is , so if is an antiderivative of , then so is for any constant . That is why you could not pin down in the first task. We cannot speak of the antiderivative, so we write the whole family of antiderivatives with an arbitrary constant : .   The symbol is the reverse of . (Later courses write this same operation as .) To find the rule for a single term, we compare what the derivative does to with what the antiderivative must do to undo it. The derivative performs three steps, and the antiderivative reverses each one, in reverse order.   Differentiating and antidifferentiating   A flow chart with two rows of boxes. The top row, labeled derivative, starts with a x to the n, then step 1 keep the constant a, step 2 multiply by the power n, step 3 lower the power of x from n to n minus 1, and ends with a n x to the n minus 1. The bottom row, labeled antiderivative, starts with a x to the n, then step 3 prime raise the power of x from n to n plus 1, step 2 prime divide by the new power n plus 1, step 1 prime keep the constant a, and ends with a over n plus 1 times x to the n plus 1, plus C.      The Power Rule for Antiderivatives  For a constant and a power , . Step is the constant multiple rule, and the sum rule lets us work one term at a time. We add a single at the end, since a sum of constants is again an arbitrary constant. A constant term is a power with , so .    Checking an Antiderivative  If , check your work by computing and verifying that it matches . The disappears when you differentiate.   Here is an example, with its check. .  Find each antiderivative, and check each answer by differentiating.                             We have no rule for a product, so what must you do to the formula first?    "
},
{
  "id": "ex-antideriv-particular",
  "level": "2",
  "url": "activity-polynomial-antiderivative.html#ex-antideriv-particular",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Finding a particular antiderivative.",
  "body": " Section 3: Finding a particular antiderivative   Sometimes we know the formula for and also one specific value of , such as at a particular . The general antiderivative could have any constant added, but the data point singles out the one constant that matches.   Finding a Particular Antiderivative    Find the general antiderivative , keeping the symbol in the formula.  Evaluate the formula at , with still present, to get .  Set equal to the known value of , and solve the equation for .  Write the final formula for using that particular value of .      Example. Find if and . . Notice that is not the given value . The data value is , which is the whole formula evaluated at , and is only one piece of it. As a check, .     Find if and .      Find if and .      An object moves along a line with velocity meters per second. At time seconds, its position is meters.   Find the position function .  Where is the object at time seconds?     "
},
{
  "id": "activity-global-extreme-values",
  "level": "1",
  "url": "activity-global-extreme-values.html",
  "type": "Worksheet",
  "number": "",
  "title": "Global Extreme Values",
  "body": " Global Extreme Values   We have used the sign of to find where a function has a local maximum or a local minimum. Now we ask a different kind of question: what is the very highest or the very lowest value the function reaches over a whole set of inputs? That is the question behind finding the cheapest design, the largest area, or the greatest height. In this activity we review the tests for local extremes, then define and find global extremes.    Section 1: Two tests for local extremes   Recall that critical points are the only places where a local extreme can occur. Once we have a critical point, there are two ways to decide what happens there. The first is the sign chart of that we have already used.   First Derivative Test for Local Extremes  Let be a critical point of , and look at the sign chart of around .  If changes from positive to negative ( ) at , then has a local maximum at .  If changes from negative to positive ( ) at , then has a local minimum at .  If does not change sign at , then has neither at .     The second test uses concavity, which we measure with the second derivative . A graph that is concave up near a horizontal tangent looks like the bottom of a bowl, and one that is concave down looks like the top of a hill.   Second Derivative Test for Local Extremes    If and is positive (think: concave up), then has a local minimum at .  If and is negative (think: concave down), then has a local maximum at .  If , the test does not tell us anything.      Use both tests on the function .  Find , factor it completely, and list the critical points.  Make a sign chart of . Use the First Derivative Test to classify each critical point, and find the -value at each one.  Find . Use the Second Derivative Test to classify each critical point. Do the two tests agree?  Which test took less work here? Describe a situation where the Second Derivative Test cannot decide, but the First Derivative Test can.        Section 2: Global extreme values   A local extreme only needs to be the highest or lowest value of the function in a small neighborhood surrounding that point. A global extreme is the highest or lowest value of the function over an entire specified set, such as an interval or the whole domain.   Global Extreme Values  A function has a global maximum on a set at means that for all other in .  A function has a global minimum on a set at means that for all other in .   Notice that must belong to , so the extreme value must actually be a value that the function takes. Where can such a point be? If is an interior point of , then is also a local extreme, so must be a critical point. Otherwise is on the boundary of .   Strategy for Finding Global Extremes    Find the critical points of that lie inside the set. Ignore any that lie outside.  Find the boundary points of the set. At a boundary point that is included in the set and where is continuous, find the function value . At a boundary point that is not included, or where is not continuous, find the limit of as approaches it instead.  Compare the -values from steps 1 and 2 to determine the range of the function on the set.  A global maximum or minimum exists only if the highest or lowest -value is actually reached by a function value. A value that is only a limit is not reached.      Example. Find the global extremes of on the set .  Since at , there is one critical point and . There are two boundary points. The point is included, and . The point is not included, so we cannot use . Instead we use a limit, .   Candidates for global extremes of on     Why it matters  -value     critical point      included boundary point      excluded boundary point  (as a limit only)      The graph of on   The part of the parabola y equals x squared for x from -1 to 2. There is a filled point at (-1,1), a filled point at the vertex (0,0), and an open point at (2,4).     The value is the lowest value, and is the highest value, but only as a limit, so the range is . The function has a global minimum of at , but does not have a global maximum. We can reach any -value with , but for every in the set there is always another -value closer to that reaches an even higher value.     In the example, the point gave the value , which is neither the global maximum nor the global minimum. Suppose the set is changed to , which now includes . What is the range, and where are the global maximum and global minimum?      Section 3: The Extreme Value Theorem   In the example, the global maximum failed to exist because the right end of the set was not included. If the set includes both of its boundary points and the function has no breaks, that problem cannot happen.   Extreme Value Theorem  If is a continuous function on a closed interval , then  will have both a global maximum and a global minimum on .   When the theorem applies, we are guaranteed that the strategy above will produce a global maximum and a global minimum. We simply compare the function values at the critical points in the interval and at the two end points, and the largest and smallest of them are the global extremes. When the theorem does not apply, because the interval is not closed or the function is not continuous, we must be careful. A global extreme might exist, or might not, and we decide by finding the range.     The function on has no global maximum. Which condition of the Extreme Value Theorem fails? Then give your own example of a function that is not continuous on a closed interval and has no global maximum there.      Section 4: Finding the range and global extremes   For each function and set below, answer the following.  Find , factor it, and list the critical points that lie inside the set.  Find the -value at each of those critical points. Then find the -value (a function value or a limit) at each boundary point.  Use these -values to state the range of the function on the set.  State whether there is a global maximum and whether there is a global minimum. If so, give the value and the -value where it occurs.        on the interval .       on the interval .       on the interval . Compare your answers with the first task. What changed when the end points were removed?       on the interval .       on the interval . Be careful about which critical points belong to the set.       on the set . The boundary of this set is the behavior of as and as , so use limits at infinity for those -values. Is the local maximum a global maximum?     "
},
{
  "id": "ex-extremes-local-tests",
  "level": "2",
  "url": "activity-global-extreme-values.html#ex-extremes-local-tests",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Two tests for local extremes.",
  "body": " Section 1: Two tests for local extremes   Recall that critical points are the only places where a local extreme can occur. Once we have a critical point, there are two ways to decide what happens there. The first is the sign chart of that we have already used.   First Derivative Test for Local Extremes  Let be a critical point of , and look at the sign chart of around .  If changes from positive to negative ( ) at , then has a local maximum at .  If changes from negative to positive ( ) at , then has a local minimum at .  If does not change sign at , then has neither at .     The second test uses concavity, which we measure with the second derivative . A graph that is concave up near a horizontal tangent looks like the bottom of a bowl, and one that is concave down looks like the top of a hill.   Second Derivative Test for Local Extremes    If and is positive (think: concave up), then has a local minimum at .  If and is negative (think: concave down), then has a local maximum at .  If , the test does not tell us anything.      Use both tests on the function .  Find , factor it completely, and list the critical points.  Make a sign chart of . Use the First Derivative Test to classify each critical point, and find the -value at each one.  Find . Use the Second Derivative Test to classify each critical point. Do the two tests agree?  Which test took less work here? Describe a situation where the Second Derivative Test cannot decide, but the First Derivative Test can.      "
},
{
  "id": "ex-extremes-global-def",
  "level": "2",
  "url": "activity-global-extreme-values.html#ex-extremes-global-def",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Global extreme values.",
  "body": " Section 2: Global extreme values   A local extreme only needs to be the highest or lowest value of the function in a small neighborhood surrounding that point. A global extreme is the highest or lowest value of the function over an entire specified set, such as an interval or the whole domain.   Global Extreme Values  A function has a global maximum on a set at means that for all other in .  A function has a global minimum on a set at means that for all other in .   Notice that must belong to , so the extreme value must actually be a value that the function takes. Where can such a point be? If is an interior point of , then is also a local extreme, so must be a critical point. Otherwise is on the boundary of .   Strategy for Finding Global Extremes    Find the critical points of that lie inside the set. Ignore any that lie outside.  Find the boundary points of the set. At a boundary point that is included in the set and where is continuous, find the function value . At a boundary point that is not included, or where is not continuous, find the limit of as approaches it instead.  Compare the -values from steps 1 and 2 to determine the range of the function on the set.  A global maximum or minimum exists only if the highest or lowest -value is actually reached by a function value. A value that is only a limit is not reached.      Example. Find the global extremes of on the set .  Since at , there is one critical point and . There are two boundary points. The point is included, and . The point is not included, so we cannot use . Instead we use a limit, .   Candidates for global extremes of on     Why it matters  -value     critical point      included boundary point      excluded boundary point  (as a limit only)      The graph of on   The part of the parabola y equals x squared for x from -1 to 2. There is a filled point at (-1,1), a filled point at the vertex (0,0), and an open point at (2,4).     The value is the lowest value, and is the highest value, but only as a limit, so the range is . The function has a global minimum of at , but does not have a global maximum. We can reach any -value with , but for every in the set there is always another -value closer to that reaches an even higher value.     In the example, the point gave the value , which is neither the global maximum nor the global minimum. Suppose the set is changed to , which now includes . What is the range, and where are the global maximum and global minimum?    "
},
{
  "id": "ex-extremes-evt",
  "level": "2",
  "url": "activity-global-extreme-values.html#ex-extremes-evt",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: The Extreme Value Theorem.",
  "body": " Section 3: The Extreme Value Theorem   In the example, the global maximum failed to exist because the right end of the set was not included. If the set includes both of its boundary points and the function has no breaks, that problem cannot happen.   Extreme Value Theorem  If is a continuous function on a closed interval , then  will have both a global maximum and a global minimum on .   When the theorem applies, we are guaranteed that the strategy above will produce a global maximum and a global minimum. We simply compare the function values at the critical points in the interval and at the two end points, and the largest and smallest of them are the global extremes. When the theorem does not apply, because the interval is not closed or the function is not continuous, we must be careful. A global extreme might exist, or might not, and we decide by finding the range.     The function on has no global maximum. Which condition of the Extreme Value Theorem fails? Then give your own example of a function that is not continuous on a closed interval and has no global maximum there.    "
},
{
  "id": "ex-extremes-practice",
  "level": "2",
  "url": "activity-global-extreme-values.html#ex-extremes-practice",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Finding the range and global extremes.",
  "body": " Section 4: Finding the range and global extremes   For each function and set below, answer the following.  Find , factor it, and list the critical points that lie inside the set.  Find the -value at each of those critical points. Then find the -value (a function value or a limit) at each boundary point.  Use these -values to state the range of the function on the set.  State whether there is a global maximum and whether there is a global minimum. If so, give the value and the -value where it occurs.        on the interval .       on the interval .       on the interval . Compare your answers with the first task. What changed when the end points were removed?       on the interval .       on the interval . Be careful about which critical points belong to the set.       on the set . The boundary of this set is the behavior of as and as , so use limits at infinity for those -values. Is the local maximum a global maximum?    "
},
{
  "id": "activity-derivative-definition",
  "level": "1",
  "url": "activity-derivative-definition.html",
  "type": "Worksheet",
  "number": "",
  "title": "The Limit Definition of the Derivative",
  "body": " The Limit Definition of the Derivative   We previously motivated the derivative function as a function that gives the slope of the tangent line. Unfortunately, we cannot use a tangent line that we do not know to find a slope between two points, since we only know one point on the graph that the tangent line touches. Instead, we use the ideas of limits and approximation. Today we turn that idea into a precise definition, use it to compute derivatives, and see when it fails to produce one.    Section 1: Approximating a slope with a limit   We can find a slope between two points that both come from the function. Using two points and on the graph of , the line joining these points is called a secant line or chord , and the slope of that line is called the average rate of change . When the two points are close together, the secant line is very close to the tangent line, so the average rate of change approximates the value of the derivative.  We define the value of the derivative to be the limit of an average rate of change. To find the slope of the tangent line at , we use the points at and , where is the displacement between the two points. The approximation becomes better as .   Definition of the Derivative at a Point     The fraction is the difference quotient  .    Example. For , use the definition of the derivative to find . Fill in each step from the board.     Compute .      Compute .      Write and simplify the difference quotient .      Compute , and state the value of .      Section 2: The derivative as a formula   The same definition can be used to find a formula for , using the variable in place of the number .   Definition of the Derivative Function       Example. For , use the definition of the derivative to find . Earlier we saw numerical evidence that the formula would be , but we had never proved that to be the formula. Now we can.     Write .      Expand .      Simplify the difference quotient .      Compute to find .      Section 3: Simple rational functions   For a rational function, simplifying the difference quotient requires finding a common denominator. The basic steps are the same as in the previous examples.   Example. For , use the definition of the derivative to find .     Write and .      Write the difference quotient and simplify it, using a common denominator.      Compute to find .      Section 4: Differentiability and continuity   Because the derivative is defined by a limit, it is possible that the limit defining the derivative does not exist. When the limit does exist, we say is differentiable at that point. If the limit does not exist or is infinite, we say is not differentiable there.   Differentiable Implies Continuous  If is differentiable at , then must be continuous at .      Reasoning for the theorem. Suppose . Record the reasoning from the board about what happens to the difference quotient at as approaches .      Copy the example graphs from the board showing a point where does not match the limit.      Section 5: Corners and piecewise functions   If is continuous, it still might not be differentiable if the difference quotient itself has different left and right limits.   One-Sided Derivatives       is differentiable at if and only if the left and right derivatives match. If has a corner at a point, then the left and right derivatives will have different values. This typically happens with piecewise functions.  At interior points of a piece of a piecewise function, is just the derivative of the formula being used. At breakpoints, we need to check two things.    Is continuous at ? Compare , , and . They all must match for to be continuous.    Do the left and right derivatives match at ? Compare and . If was continuous and these agree, then has that limiting slope value. Otherwise does not exist.     Example. Consider Decide whether exists.     Check continuity at : compare , , and .      Check the slopes: find on each piece, then compare and .      State your conclusion about .     "
},
{
  "id": "ex-defderiv-secant",
  "level": "2",
  "url": "activity-derivative-definition.html#ex-defderiv-secant",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Approximating a slope with a limit.",
  "body": " Section 1: Approximating a slope with a limit   We can find a slope between two points that both come from the function. Using two points and on the graph of , the line joining these points is called a secant line or chord , and the slope of that line is called the average rate of change . When the two points are close together, the secant line is very close to the tangent line, so the average rate of change approximates the value of the derivative.  We define the value of the derivative to be the limit of an average rate of change. To find the slope of the tangent line at , we use the points at and , where is the displacement between the two points. The approximation becomes better as .   Definition of the Derivative at a Point     The fraction is the difference quotient  .    Example. For , use the definition of the derivative to find . Fill in each step from the board.     Compute .      Compute .      Write and simplify the difference quotient .      Compute , and state the value of .    "
},
{
  "id": "ex-defderiv-function",
  "level": "2",
  "url": "activity-derivative-definition.html#ex-defderiv-function",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: The derivative as a formula.",
  "body": " Section 2: The derivative as a formula   The same definition can be used to find a formula for , using the variable in place of the number .   Definition of the Derivative Function       Example. For , use the definition of the derivative to find . Earlier we saw numerical evidence that the formula would be , but we had never proved that to be the formula. Now we can.     Write .      Expand .      Simplify the difference quotient .      Compute to find .    "
},
{
  "id": "ex-defderiv-rational",
  "level": "2",
  "url": "activity-derivative-definition.html#ex-defderiv-rational",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Simple rational functions.",
  "body": " Section 3: Simple rational functions   For a rational function, simplifying the difference quotient requires finding a common denominator. The basic steps are the same as in the previous examples.   Example. For , use the definition of the derivative to find .     Write and .      Write the difference quotient and simplify it, using a common denominator.      Compute to find .    "
},
{
  "id": "ex-defderiv-differentiable",
  "level": "2",
  "url": "activity-derivative-definition.html#ex-defderiv-differentiable",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: Differentiability and continuity.",
  "body": " Section 4: Differentiability and continuity   Because the derivative is defined by a limit, it is possible that the limit defining the derivative does not exist. When the limit does exist, we say is differentiable at that point. If the limit does not exist or is infinite, we say is not differentiable there.   Differentiable Implies Continuous  If is differentiable at , then must be continuous at .      Reasoning for the theorem. Suppose . Record the reasoning from the board about what happens to the difference quotient at as approaches .      Copy the example graphs from the board showing a point where does not match the limit.    "
},
{
  "id": "ex-defderiv-corners",
  "level": "2",
  "url": "activity-derivative-definition.html#ex-defderiv-corners",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "Section 5: Corners and piecewise functions.",
  "body": " Section 5: Corners and piecewise functions   If is continuous, it still might not be differentiable if the difference quotient itself has different left and right limits.   One-Sided Derivatives       is differentiable at if and only if the left and right derivatives match. If has a corner at a point, then the left and right derivatives will have different values. This typically happens with piecewise functions.  At interior points of a piece of a piecewise function, is just the derivative of the formula being used. At breakpoints, we need to check two things.    Is continuous at ? Compare , , and . They all must match for to be continuous.    Do the left and right derivatives match at ? Compare and . If was continuous and these agree, then has that limiting slope value. Otherwise does not exist.     Example. Consider Decide whether exists.     Check continuity at : compare , , and .      Check the slopes: find on each piece, then compare and .      State your conclusion about .    "
},
{
  "id": "handout-derivative-rules",
  "level": "1",
  "url": "handout-derivative-rules.html",
  "type": "Handout",
  "number": "",
  "title": "Derivative Rules",
  "body": " Derivative Rules   The limit definition of the derivative is too slow to use on every formula we meet. In Using Limit Rules we avoided the - definition by building complicated limits from the limits of simpler pieces. We do the same thing here. This handout gives the rules for finding the derivative of a sum, a constant multiple, a product, a reciprocal, a quotient, and a composition, and it shows the full reasoning behind each one. You are not expected to reproduce these proofs. You are expected to know the rules, to know that each one has a reason, and to understand the idea of that reason.    The Common Setup  For every rule except the last one, we start with two functions and for which we already know the derivatives and . We want a formula for the derivative of a new function built from and .   Notation for Changes  For a fixed value of and a step , define the changes .  Rearranging gives two substitutions that we will use repeatedly: .   The statement that and are known is the statement that these two limits are given to us: . For each new function, the derivative is the limit of its difference quotient, so we rewrite that difference quotient using , , and , and then use the limit rules.  In all of these limits, is fixed and only changes. This means and behave like constants as .  We need one more fact, which comes from the limit rules.   Changes Shrink to Zero   If exists, then . Likewise, if exists, then .    Since in a difference quotient, we can write . By the limit rule for products, . The same argument works for .    In words, a function with a derivative has no jumps at that point, because the output change disappears as the input change disappears. That is, a function must be continuous at any point where exists.    The Sum Rule   Sum Rule        Let . The difference quotient of uses , so . By the limit rule for sums, .      The Constant Multiple Rule   Constant Multiple Rule   For any constant , .    Let . Then , so . By the limit rule for constant multiples, .     Subtraction  Taking and then applying the sum rule gives the difference rule .     The Product Rule  A product is where it becomes tempting to guess that is just . The proof shows why that guess fails.   Product Rule        Let . Substituting and , and multiplying out, . Subtracting removes the first term, so .  Now take the limit of each of the three terms, using the limit rules for sums and products. The functions and do not depend on , so they act as constants. The first two terms have limits and . For the third term, by while , so . Therefore .     Where the Two Terms Come From  The product changes because changes while stays put, and because changes while stays put. Those are the terms and . The term is the change from both changing together, and it is so small compared with that it disappears in the limit.     The Reciprocal Rule   Reciprocal Rule   If , then .    Let . Then . Subtracting the two fractions over a common denominator, . Dividing by gives the difference quotient .  Now take the limit. The first factor has limit . By , , so . Since , the limit rule for reciprocals and products applies to the second factor, and its limit is . Therefore .      The Quotient Rule   Quotient Rule   If , then .     No New Limit Needed  As with the limit rule for quotients, this rule follows from earlier rules because is the product of with the reciprocal .    Write . The product rule, with as the second function, gives . The reciprocal rule supplies the last derivative, so . The second line rewrites the first fraction with the common denominator .     The Chain Rule  The chain rule is for a composition  , where the output of is the input of . The setup is different from the previous rules, and we will not attempt a careful proof, because the careful version is tedious. Instead we use an idea about how small changes are passed along from one function to the next.   Step 1: the inner function. Let . When changes by , the value of changes by . By the definition of the derivative, is approximately when is small. Rearranging that approximation gives . We can read this as follows: the derivative is an amplification factor that tells us how large a change in results from a small change in .   Step 2: the outer function. Let . The same reasoning applies to , with as its input. The derivative is the amplification factor from a small change in to the resulting change in : .   Step 3: pass the change along. Substitute the result of Step 1 into the result of Step 2. A change is amplified by to become , and that change is amplified by to become : .   Step 4: compare with the composition. Now think of the composition as one function . The derivative is the single amplification factor from a change in to the change in , so . Both and are the factor multiplying in an approximation for the same , and the approximations become exact as . The two factors must therefore agree.   Chain Rule   If has a derivative at and has a derivative at , then .    In words, the derivative of a composition is the derivative of the outer function, evaluated at the inner function, times the derivative of the inner function. In the notation of this section, the rule says .   Using the Chain Rule   Find the derivative of .    The inner function is and the outer function is . Their derivatives are and . Evaluating at the inner function and multiplying by , .      Summary of the Rules   Derivative Rules      Sum Rule:       Constant Multiple Rule:  for any constant      Product Rule:       Reciprocal Rule:       Quotient Rule:       Chain Rule:         "
},
{
  "id": "thm-change-goes-to-zero",
  "level": "2",
  "url": "handout-derivative-rules.html#thm-change-goes-to-zero",
  "type": "Theorem",
  "number": "70",
  "title": "Changes Shrink to Zero.",
  "body": " Changes Shrink to Zero   If exists, then . Likewise, if exists, then .    Since in a difference quotient, we can write . By the limit rule for products, . The same argument works for .   "
},
{
  "id": "handout-derivative-rules-3-8",
  "level": "2",
  "url": "handout-derivative-rules.html#handout-derivative-rules-3-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "continuous "
},
{
  "id": "thm-derivative-sum",
  "level": "2",
  "url": "handout-derivative-rules.html#thm-derivative-sum",
  "type": "Theorem",
  "number": "71",
  "title": "Sum Rule.",
  "body": " Sum Rule        Let . The difference quotient of uses , so . By the limit rule for sums, .   "
},
{
  "id": "thm-derivative-constant-multiple",
  "level": "2",
  "url": "handout-derivative-rules.html#thm-derivative-constant-multiple",
  "type": "Theorem",
  "number": "72",
  "title": "Constant Multiple Rule.",
  "body": " Constant Multiple Rule   For any constant , .    Let . Then , so . By the limit rule for constant multiples, .   "
},
{
  "id": "handout-derivative-rules-5-3",
  "level": "2",
  "url": "handout-derivative-rules.html#handout-derivative-rules-5-3",
  "type": "Remark",
  "number": "73",
  "title": "Subtraction.",
  "body": " Subtraction  Taking and then applying the sum rule gives the difference rule .  "
},
{
  "id": "thm-derivative-product",
  "level": "2",
  "url": "handout-derivative-rules.html#thm-derivative-product",
  "type": "Theorem",
  "number": "74",
  "title": "Product Rule.",
  "body": " Product Rule        Let . Substituting and , and multiplying out, . Subtracting removes the first term, so .  Now take the limit of each of the three terms, using the limit rules for sums and products. The functions and do not depend on , so they act as constants. The first two terms have limits and . For the third term, by while , so . Therefore .   "
},
{
  "id": "handout-derivative-rules-6-4",
  "level": "2",
  "url": "handout-derivative-rules.html#handout-derivative-rules-6-4",
  "type": "Remark",
  "number": "75",
  "title": "Where the Two Terms Come From.",
  "body": " Where the Two Terms Come From  The product changes because changes while stays put, and because changes while stays put. Those are the terms and . The term is the change from both changing together, and it is so small compared with that it disappears in the limit.  "
},
{
  "id": "thm-derivative-reciprocal",
  "level": "2",
  "url": "handout-derivative-rules.html#thm-derivative-reciprocal",
  "type": "Theorem",
  "number": "76",
  "title": "Reciprocal Rule.",
  "body": " Reciprocal Rule   If , then .    Let . Then . Subtracting the two fractions over a common denominator, . Dividing by gives the difference quotient .  Now take the limit. The first factor has limit . By , , so . Since , the limit rule for reciprocals and products applies to the second factor, and its limit is . Therefore .   "
},
{
  "id": "thm-derivative-quotient",
  "level": "2",
  "url": "handout-derivative-rules.html#thm-derivative-quotient",
  "type": "Theorem",
  "number": "77",
  "title": "Quotient Rule.",
  "body": " Quotient Rule   If , then .   "
},
{
  "id": "handout-derivative-rules-8-3",
  "level": "2",
  "url": "handout-derivative-rules.html#handout-derivative-rules-8-3",
  "type": "Remark",
  "number": "78",
  "title": "No New Limit Needed.",
  "body": " No New Limit Needed  As with the limit rule for quotients, this rule follows from earlier rules because is the product of with the reciprocal .  "
},
{
  "id": "handout-derivative-rules-8-4",
  "level": "2",
  "url": "handout-derivative-rules.html#handout-derivative-rules-8-4",
  "type": "Proof",
  "number": "1",
  "title": "",
  "body": " Write . The product rule, with as the second function, gives . The reciprocal rule supplies the last derivative, so . The second line rewrites the first fraction with the common denominator .  "
},
{
  "id": "handout-derivative-rules-9-3",
  "level": "2",
  "url": "handout-derivative-rules.html#handout-derivative-rules-9-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "amplification factor "
},
{
  "id": "thm-derivative-chain",
  "level": "2",
  "url": "handout-derivative-rules.html#thm-derivative-chain",
  "type": "Theorem",
  "number": "79",
  "title": "Chain Rule.",
  "body": " Chain Rule   If has a derivative at and has a derivative at , then .   "
},
{
  "id": "ex-handout-chain-sample",
  "level": "2",
  "url": "handout-derivative-rules.html#ex-handout-chain-sample",
  "type": "Example",
  "number": "80",
  "title": "Using the Chain Rule.",
  "body": " Using the Chain Rule   Find the derivative of .    The inner function is and the outer function is . Their derivatives are and . Evaluating at the inner function and multiplying by , .   "
},
{
  "id": "assemblage-derivative-rules-summary-2",
  "level": "2",
  "url": "handout-derivative-rules.html#assemblage-derivative-rules-summary-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Sum Rule: Constant Multiple Rule: Product Rule: Reciprocal Rule: Quotient Rule: Chain Rule: "
},
{
  "id": "activity-chain-rule",
  "level": "1",
  "url": "activity-chain-rule.html",
  "type": "Worksheet",
  "number": "",
  "title": "Powers and the Chain Rule",
  "body": " Powers and the Chain Rule   In we collected the rules for differentiating sums, constant multiples, products, reciprocals, quotients, and compositions. Today we practice using them. The only power rule we have officially is for positive integer powers and for the square root . We first see how the other rules support the power rule, and then we focus on the chain rule.    Section 1: Powers from the product rule   A positive integer power is a repeated product, so the product rule can build the power rule one step at a time. For example, , and so .  Each new power can now use the result before it.     Write and use the product rule to find .      Write and use the product rule to find .      Section 2: Negative powers from the reciprocal rule   A negative integer power is the reciprocal of a positive power. For example, , so the reciprocal rule gives, for , . This is the same pattern as the power rule: bring down the exponent, then subtract from it.   The Power Rules We Know  For any integer (with when is negative), .  For the square root, with , .      Use the reciprocal rule to find , and check that your answer agrees with the power rule.      Section 3: Product and quotient rule practice   Identify the two formulas being multiplied or divided, and find the derivative of each one before putting the rule together.     Use the product rule to find for .      Let .     Use the quotient rule to find . Simplify the numerator and factor it completely.      Make a sign chart for .      Make a sign chart for . Where is increasing, where is it decreasing, and where does it have a local maximum or a local minimum?       Section 4: The chain rule   The chain rule is for a composition , where the output of an inner function is the input of an outer function.   The Chain Rule  For , write , so that . Then .   For each composition, state the inner function and the outer function , find and , and then write in terms of .     Let . Split your group into two pairs. Each pair does one part, then compare your results.     Write and find with the product rule.      Find with the chain rule.                 Instead of using the reciprocal rule, first rewrite as a power so that it is a composition.         First rewrite as a composition with a power.      Section 5: Combining rules   Many formulas need more than one rule. Decide which operation is performed last when you evaluate the formula. That operation tells you which rule to use first.     Find , and factor your answer.      In Section 3 you analyzed and found .   Differentiate to find , and simplify.  Use the sign of to decide where the graph of is concave up and where it is concave down.      "
},
{
  "id": "ex-chain-power-product",
  "level": "2",
  "url": "activity-chain-rule.html#ex-chain-power-product",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Powers from the product rule.",
  "body": " Section 1: Powers from the product rule   A positive integer power is a repeated product, so the product rule can build the power rule one step at a time. For example, , and so .  Each new power can now use the result before it.     Write and use the product rule to find .      Write and use the product rule to find .    "
},
{
  "id": "ex-chain-power-negative",
  "level": "2",
  "url": "activity-chain-rule.html#ex-chain-power-negative",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Negative powers from the reciprocal rule.",
  "body": " Section 2: Negative powers from the reciprocal rule   A negative integer power is the reciprocal of a positive power. For example, , so the reciprocal rule gives, for , . This is the same pattern as the power rule: bring down the exponent, then subtract from it.   The Power Rules We Know  For any integer (with when is negative), .  For the square root, with , .      Use the reciprocal rule to find , and check that your answer agrees with the power rule.    "
},
{
  "id": "ex-chain-product-quotient",
  "level": "2",
  "url": "activity-chain-rule.html#ex-chain-product-quotient",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: Product and quotient rule practice.",
  "body": " Section 3: Product and quotient rule practice   Identify the two formulas being multiplied or divided, and find the derivative of each one before putting the rule together.     Use the product rule to find for .      Let .     Use the quotient rule to find . Simplify the numerator and factor it completely.      Make a sign chart for .      Make a sign chart for . Where is increasing, where is it decreasing, and where does it have a local maximum or a local minimum?     "
},
{
  "id": "ex-chain-composition",
  "level": "2",
  "url": "activity-chain-rule.html#ex-chain-composition",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: The chain rule.",
  "body": " Section 4: The chain rule   The chain rule is for a composition , where the output of an inner function is the input of an outer function.   The Chain Rule  For , write , so that . Then .   For each composition, state the inner function and the outer function , find and , and then write in terms of .     Let . Split your group into two pairs. Each pair does one part, then compare your results.     Write and find with the product rule.      Find with the chain rule.                 Instead of using the reciprocal rule, first rewrite as a power so that it is a composition.         First rewrite as a composition with a power.    "
},
{
  "id": "ex-chain-combined",
  "level": "2",
  "url": "activity-chain-rule.html#ex-chain-combined",
  "type": "Worksheet Exercise",
  "number": "5",
  "title": "Section 5: Combining rules.",
  "body": " Section 5: Combining rules   Many formulas need more than one rule. Decide which operation is performed last when you evaluate the formula. That operation tells you which rule to use first.     Find , and factor your answer.      In Section 3 you analyzed and found .   Differentiate to find , and simplify.  Use the sign of to decide where the graph of is concave up and where it is concave down.     "
},
{
  "id": "activity-related-rates",
  "level": "1",
  "url": "activity-related-rates.html",
  "type": "Worksheet",
  "number": "",
  "title": "Mixing Derivative Rules and Related Rates",
  "body": " Mixing Derivative Rules and Related Rates   So far we have used the derivative rules on formulas where we know every function. Often we only know that some quantity is a function without knowing its formula. We first practice using the rules on formulas that mix powers and polynomials with unspecified functions. Then we see that the same ideas let us compare how quickly several quantities change at the same moment, when they are all changing with time.    Section 1: Rules with unspecified functions   In this section , , and are differentiable functions that we have no formula for. We differentiate every power and polynomial piece completely, and we leave a derivative of an unspecified function as or .  When an unspecified function has a formula inside it, the chain rule applies. For example, , where means the derivative function evaluated at the input .  For each function below, decide which operation is performed last when you evaluate the formula. That operation tells you which rule to use first.        Find .         Find .         Find . The inner function is and the outer function is a power.      Let again, and suppose that , , and . Find . Which value of do you need, and why?      Section 2: Quantities that change with time   The area of a circle is a function of its radius, . Now imagine a circle that is growing. At each moment in time the circle has some radius and some area , so both are functions of time, and the relationship still holds at every moment: . We usually suppress the and just write .   Differentiating with Respect to Time  If is a quantity that depends on time, then is its rate of change with respect to time. Because is the inner function, the chain rule gives .  An equation relating several quantities is true at every moment, so we may differentiate both sides of it with respect to .      Differentiate both sides of with respect to to find . Compare your result with your answer for in Section 1. Which part of the new formula plays the role of , and which part plays the role of ?      Suppose is measured in centimeters and is measured in seconds. What are the units of ? What are the units of ?      Section 3: A growing puddle   A puddle of water is forming so that it makes a perfect circle. Water is being added so that the area of the puddle is increasing at a rate of . We want to know how fast the radius is increasing at the moment when the puddle has a radius of .   Solving a Related Rates Problem    Name the quantities that change with time, and write down which rates are given and which rate is asked for.  Write an equation relating the quantities that is true at every moment.  Differentiate both sides with respect to .  Only now substitute the values at the moment of interest, and solve for the unknown rate.        Write the given rate and the requested rate using derivative notation, and write down the value of the radius at the moment of interest.      Use your equation from Section 2 to find the rate of change of the radius at the moment when the radius is . Include units.      Suppose a classmate substitutes into  before differentiating. What would they get for ? Explain why this does not match the situation.      Find the rate of change of the radius at the moment when the radius is . Why does it make sense that this is smaller than your previous answer, even though the area is growing at the same rate?      Section 4: A per capita quantity   A town tracks its total food consumption and its population. Let be the total food consumed by the town in a year, measured in kilograms, and let be the number of people living in the town, where is measured in years. The per capita consumption is the amount of food consumed per person per year, . Here , , and are all functions of time. In this town, both the total food consumed and the population are increasing.     Differentiate both sides of with respect to . Use and in your answer.      At a certain moment the town has the following values.   people, and the population is increasing at people per year.  kg per year, and the total is increasing at kg per year each year.      Find the per capita consumption at this moment.      Find at this moment, with units. Is the per capita consumption increasing or decreasing?       Both the total food and the population are increasing, but the amount per person is decreasing. Find what fraction of its current value each of and is gaining per year, and use those two fractions to explain why.      A classmate claims that . Compute this quantity with the values above. How can you tell from the sign of the result that the claim cannot be right?     "
},
{
  "id": "ex-related-mixed-rules",
  "level": "2",
  "url": "activity-related-rates.html#ex-related-mixed-rules",
  "type": "Worksheet Exercise",
  "number": "1",
  "title": "Section 1: Rules with unspecified functions.",
  "body": " Section 1: Rules with unspecified functions   In this section , , and are differentiable functions that we have no formula for. We differentiate every power and polynomial piece completely, and we leave a derivative of an unspecified function as or .  When an unspecified function has a formula inside it, the chain rule applies. For example, , where means the derivative function evaluated at the input .  For each function below, decide which operation is performed last when you evaluate the formula. That operation tells you which rule to use first.        Find .         Find .         Find . The inner function is and the outer function is a power.      Let again, and suppose that , , and . Find . Which value of do you need, and why?    "
},
{
  "id": "ex-related-time-functions",
  "level": "2",
  "url": "activity-related-rates.html#ex-related-time-functions",
  "type": "Worksheet Exercise",
  "number": "2",
  "title": "Section 2: Quantities that change with time.",
  "body": " Section 2: Quantities that change with time   The area of a circle is a function of its radius, . Now imagine a circle that is growing. At each moment in time the circle has some radius and some area , so both are functions of time, and the relationship still holds at every moment: . We usually suppress the and just write .   Differentiating with Respect to Time  If is a quantity that depends on time, then is its rate of change with respect to time. Because is the inner function, the chain rule gives .  An equation relating several quantities is true at every moment, so we may differentiate both sides of it with respect to .      Differentiate both sides of with respect to to find . Compare your result with your answer for in Section 1. Which part of the new formula plays the role of , and which part plays the role of ?      Suppose is measured in centimeters and is measured in seconds. What are the units of ? What are the units of ?    "
},
{
  "id": "ex-related-puddle",
  "level": "2",
  "url": "activity-related-rates.html#ex-related-puddle",
  "type": "Worksheet Exercise",
  "number": "3",
  "title": "Section 3: A growing puddle.",
  "body": " Section 3: A growing puddle   A puddle of water is forming so that it makes a perfect circle. Water is being added so that the area of the puddle is increasing at a rate of . We want to know how fast the radius is increasing at the moment when the puddle has a radius of .   Solving a Related Rates Problem    Name the quantities that change with time, and write down which rates are given and which rate is asked for.  Write an equation relating the quantities that is true at every moment.  Differentiate both sides with respect to .  Only now substitute the values at the moment of interest, and solve for the unknown rate.        Write the given rate and the requested rate using derivative notation, and write down the value of the radius at the moment of interest.      Use your equation from Section 2 to find the rate of change of the radius at the moment when the radius is . Include units.      Suppose a classmate substitutes into  before differentiating. What would they get for ? Explain why this does not match the situation.      Find the rate of change of the radius at the moment when the radius is . Why does it make sense that this is smaller than your previous answer, even though the area is growing at the same rate?    "
},
{
  "id": "ex-related-per-capita",
  "level": "2",
  "url": "activity-related-rates.html#ex-related-per-capita",
  "type": "Worksheet Exercise",
  "number": "4",
  "title": "Section 4: A per capita quantity.",
  "body": " Section 4: A per capita quantity   A town tracks its total food consumption and its population. Let be the total food consumed by the town in a year, measured in kilograms, and let be the number of people living in the town, where is measured in years. The per capita consumption is the amount of food consumed per person per year, . Here , , and are all functions of time. In this town, both the total food consumed and the population are increasing.     Differentiate both sides of with respect to . Use and in your answer.      At a certain moment the town has the following values.   people, and the population is increasing at people per year.  kg per year, and the total is increasing at kg per year each year.      Find the per capita consumption at this moment.      Find at this moment, with units. Is the per capita consumption increasing or decreasing?       Both the total food and the population are increasing, but the amount per person is decreasing. Find what fraction of its current value each of and is gaining per year, and use those two fractions to explain why.      A classmate claims that . Compute this quantity with the values above. How can you tell from the sign of the result that the claim cannot be right?    "
},
{
  "id": "handouts",
  "level": "1",
  "url": "handouts.html",
  "type": "Chapter",
  "number": "",
  "title": "Handouts",
  "body": " Handouts    "
},
{
  "id": "homework",
  "level": "1",
  "url": "homework.html",
  "type": "Chapter",
  "number": "",
  "title": "Homework",
  "body": " Homework    "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
