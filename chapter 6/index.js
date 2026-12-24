// Question 1: Write a program to take a number in a variable, do the required arithmetic to display the following result in your browser:
var a = 10;
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write(".....................................<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// Question 2: What will be the output in variables a, b & result after execution of the following script:
// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;
// Explain the output at each stage:
// --a;
// --a - --b;
// --a - --b + ++b;
// --a - --b + ++b + b--;
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
// --a = 1
// --a - --b = 1 - 0 = 1
// --a - --b + ++b = 1 - 0 + 1 = 2
// --a - --b + ++b + b-- = 1 - 0 + 1 + 1 = 3
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result + "<br><br>");

// Question 3: Write a program that takes input a name from user & greet the user.
var userName = prompt("Enter your name:");
alert("Welcome, " + userName + "!");

// Question 5: Write a program to take input a number from user & display it's multiplication table on your browser. If user does not enter a new number, multiplication table of 5 should be displayed by default.
var tableNumber = prompt("Enter a number for multiplication table:");
if (tableNumber === "" || tableNumber === null) {
  tableNumber = 5;
}
document.write(tableNumber + " x 1 = " + tableNumber * 1 + "<br>");
document.write(tableNumber + " x 2 = " + tableNumber * 2 + "<br>");
document.write(tableNumber + " x 3 = " + tableNumber * 3 + "<br>");
document.write(tableNumber + " x 4 = " + tableNumber * 4 + "<br>");
document.write(tableNumber + " x 5 = " + tableNumber * 5 + "<br>");
document.write(tableNumber + " x 6 = " + tableNumber * 6 + "<br>");
document.write(tableNumber + " x 7 = " + tableNumber * 7 + "<br>");
document.write(tableNumber + " x 8 = " + tableNumber * 8 + "<br>");
document.write(tableNumber + " x 9 = " + tableNumber * 9 + "<br>");
document.write(tableNumber + " x 10 = " + tableNumber * 10 + "<br><br>");

// Question 6: Take
// a) Take three subjects name from user and store them in 3 different variables.
// b) Total marks for each subject is 100, store it in another variable.
// c) Take obtained marks for first subject from user and stored it in different variable.
// d) Take obtained marks for remaining 2 subjects from user and store them in variables.
// e) Now calculate total marks and percentage and show the result in browser like this. (Hint: user table)
var subject1 = prompt("Enter first subject name:");
var subject2 = prompt("Enter second subject name:");
var subject3 = prompt("Enter third subject name:");

var totalMarks = 100;

var obtained1 = +prompt("Enter obtained marks for " + subject1 + ":");
var obtained2 = +prompt("Enter obtained marks for " + subject2 + ":");
var obtained3 = +prompt("Enter obtained marks for " + subject3 + ":");

var percentage1 = (obtained1 / totalMarks) * 100;
var percentage2 = (obtained2 / totalMarks) * 100;
var percentage3 = (obtained3 / totalMarks) * 100;

var totalObtained = obtained1 + obtained2 + obtained3;
var totalPercentage = (totalObtained / 300) * 100;

document.write("<table border='1'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + obtained1 + "</td><td>" + percentage1 + "%</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + obtained2 + "</td><td>" + percentage2 + "%</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + obtained3 + "</td><td>" + percentage3 + "%</td></tr>");
document.write("<tr><td></td><td>300</td><td>" + totalObtained + "</td><td>" + totalPercentage + "%</td></tr>");
document.write("</table>");