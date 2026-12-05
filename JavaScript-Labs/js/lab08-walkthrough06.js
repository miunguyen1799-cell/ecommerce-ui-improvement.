/* Exercise 8.6: Built-in JavaScript Objects */
var stringOne = new String("Test");
var stringTwo = "Test";
var stringThree = "Test";
var stringFour = new String("Test");
document.write("<p>stringOne = " + stringOne + "</p>");
document.write("<p>typeof stringOne = " + typeof stringOne + "<br>typeof stringThree = " + typeof stringThree + "</p>");
document.write("<p>stringOne == stringTwo: " + (stringOne == stringTwo) + "</p>");
document.write("<p>stringOne == stringFour: " + (stringOne == stringFour) + "</p>");
document.write("<p>stringOne === stringTwo: " + (stringOne === stringTwo) + "</p>");
document.write("<p>stringTwo === stringThree: " + (stringTwo === stringThree) + "</p>");
document.write("<p>stringTwo === stringFour: " + (stringTwo === stringFour) + "</p>");
var dateOne = new Date();
document.write("<p>Date: " + dateOne.toLocaleString("vi-VN") + "</p>");
document.write("<p>Math.PI = " + Math.PI + "<br>Math.sqrt(4) = " + Math.sqrt(4) + "<br>Math.random() = " + Math.random() + "</p>");
