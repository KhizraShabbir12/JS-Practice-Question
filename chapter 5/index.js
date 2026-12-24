// Question 1: Write a program that take two numbers & add them in a new variable. Show the result in your browser.
var num1 = 3;
var num2 = 5;
var sum = num1 + num2;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");

// Question 2: Repeat task1 for subtraction, multiplication, division & modulus.
var sub = num1 - num2;
document.write("Subtraction of " + num1 + " and " + num2 + " is " + sub + "<br>");
var mul = num1 * num2;
document.write("Multiplication of " + num1 + " and " + num2 + " is " + mul + "<br>");
var div = num1 / num2;
document.write("Division of " + num1 + " and " + num2 + " is " + div + "<br>");
var mod = num1 % num2;
document.write("Modulus of " + num1 + " and " + num2 + " is " + mod + "<br><br>");

// Question 3: Do the following using JS Mathematic Expressions
// a. Declare a variable.
// b. Show the value of variable in your browser like "Value after variable declaration is: ??".
// c. Initialize the variable with some number.
// d. Show the value of variable in your browser like "Initial value: 5".
// e. Increment the variable.
// f. Show the value of variable in your browser like "Value after increment is: 6".
// g. Add 7 to the variable.
// h. Show the value of variable in your browser like "Value after addition is: 13".
// i. Decrement the variable.
// j. Show the value of variable in your browser like "Value after decrement is: 12".
// k. Show the remainder after dividing the variable's value by 3.
// l. Output: "The remainder is : 0".
var a;
document.write("Value after variable declaration is " + a + "<br>");
a = 5;
document.write("Initial value: " + a + "<br>");
a++;
document.write("Value after increment is: " + a + "<br>");
a = a + 7;
document.write("Value after addition is: " + a + "<br>");
a--;
document.write("Value after decrement is: " + a + "<br>");
var remainder = a % 3;
document.write("The remainder is: " + remainder + "<br><br>");

// Question 4: Cost of one movie ticket is 600 PKR. Write a script to store ticket price in a variable & calculate the cost of buying 5 tickets to a movie.
var ticketPrice = 600;
var totalTicketCost = ticketPrice * 5;
document.write("Total cost to buy 5 tickets to a movie is " + totalTicketCost + "PKR<br><br>");

// Question 5: Write a script to display multiplication table of any number in your browser.
var tableNum = 4;
document.write("Table of " + tableNum + "<br>");
document.write(tableNum + "x1=" + tableNum * 1 + "<br>");
document.write(tableNum + "x2=" + tableNum * 2 + "<br>");
document.write(tableNum + "x3=" + tableNum * 3 + "<br>");
document.write(tableNum + "x4=" + tableNum * 4 + "<br>");
document.write(tableNum + "x5=" + tableNum * 5 + "<br>");
document.write(tableNum + "x6=" + tableNum * 6 + "<br>");
document.write(tableNum + "x7=" + tableNum * 7 + "<br>");
document.write(tableNum + "x8=" + tableNum * 8 + "<br>");
document.write(tableNum + "x9=" + tableNum * 9 + "<br>");
document.write(tableNum + "x10=" + tableNum * 10 + "<br><br>");

// Question 6: The Temperature Converter: It's hot out! Let's make a converter based on the steps here.
// a. Store a Celsius temperature into a variable.
// b. Convert it to Fahrenheit & output "NNoC is NNoF".
// c. Now store a Fahrenheit temperature into a variable.
// d. Convert it to Celsius & output "NNoF is NNoC".
var celsius = 25;
var fahrenheit = (celsius * 9 / 5) + 32;
document.write(celsius + "°C is " + fahrenheit + "°F<br>");
var fahrenheit2 = 70;
var celsius2 = (fahrenheit2 - 32) * 5 / 9;
document.write(fahrenheit2 + "°F is " + celsius2 + "°C<br><br>");

// Question 7: Write a program to implement checkout process of a shopping cart system for an e-commerce website. Store the following in variables
// a. Price of item 1
// b. Price of item 2
// c. Ordered quantity of item 1
// d. Ordered Quantity of item 2
// e. Shipping charges
// Compute the total cost & show the receipt in your browser.
var price1 = 650;
var quantity1 = 3;
var price2 = 100;
var quantity2 = 7;
var shipping = 100;
var totalCost = (price1 * quantity1) + (price2 * quantity2) + shipping;
document.write("<h1>Shopping Cart</h1>");
document.write("Price of item 1 is " + price1 + "<br>");
document.write("Quantity of item 1 is " + quantity1 + "<br>");
document.write("Price of item 2 is " + price2 + "<br>");
document.write("Quantity of item 2 is " + quantity2 + "<br>");
document.write("Shipping Charges " + shipping + "<br><br>");
document.write("Total cost of your order is " + totalCost + "<br><br>");

// Question 8: Store total marks & marks obtained by a student in 2 variables. Compute the percentage & show the result in your browser
var totalMarks = 980;
var obtainedMarks = 804;
var percentage = (obtainedMarks / totalMarks) * 100;
document.write("<h1>Marks Sheet</h1>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");

// Question 9: Assume we have 10 US dollars & 25 Saudi Riyals. Write a script to convert the total currency to Pakistani Rupees. Perform all calculations in a single expression. (Exchange rates : 1 US Dollar = 104.80 Pakistani Rupee and 1 Saudi Riyal = 28 Pakistani Rupee)
var totalPKR = (10 * 104.80) + (25 * 28);
document.write("<h1>Currency in PKR</h1>");
document.write("Total Currency in PKR: " + totalPKR + "<br><br>");

// Question 10: Write a program to initialize a variable with some number and do arithmetic in following sequence:
// a. Add 5
// b. Multiply by 10
// c. Divide the result by 2
// Perform all calculations in a single expression
var num = 10;
var result = ((num + 5) * 10) / 2;
document.write("Result: " + result + "<br><br>");

// Question 11: The Age Calculator: Forgot how old someone is? Calculate it!
// a. Store the current year in a variable.
// b. Store their birth year in a variable.
// c. Calculate their 2 possible ages based on the stored values.
var currentYear = 2016;
var birthYear = 1992;
var age = currentYear - birthYear;
document.write("<h1>Age Calculator</h1>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("Your Age is: " + age + "<br><br>");

// Question 12: The Geometrizer: Calculate properties of a circle.
// a. Store a radius into a variable.
// b. Calculate the circumference based on the radius, and output "The circumference is NN".
// c. Calculate the area based on the radius, and output "The area is NN". (Hint : Circumference of a circle = 2 π r, π = 3.142, Area of a circle = π r2, π = 3.142)
var radius = 20;
var circumference = 2 * 3.142 * radius;
var area = 3.142 * radius * radius;
document.write("<h1>The Geometrizer</h1>");
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br><br>");

// Question 13: The Lifetime Supply Calculator: Ever wonder how much a "lifetime supply" of your favorite snack is? Wonder no more.
// a. Store your favorite snack into a variable
// b. Store your current age into a variable.
// c. Store a maximum age into a variable.
// d. Store an estimated amount per day (as a number).
// e. Calculate how many would you eat total for the rest of your life.
var snack = "chocolate chip";
var currentAge = 15;
var maxAge = 65;
var amountPerDay = 3;
var totalSnacks = (maxAge - currentAge) * amountPerDay;
document.write("<h1>The Lifetime Supply Calculator</h1>");
document.write("Favourite Snack: " + snack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + amountPerDay + "<br>");
document.write("You will need " + totalSnacks + " " + snack + " to last you until the ripe old age of " + maxAge);