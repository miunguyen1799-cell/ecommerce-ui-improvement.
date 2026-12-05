/* Exercise 8.7 — Arrays and a 30-day calendar */
var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");

document.write("<table border='1'>");
document.write("<tr>");
for (var i = 0; i < daysOfWeek.length; i++) {
  if (daysOfWeek[i].length > 3) {
    document.write("<th><em>" + daysOfWeek[i] + "</em></th>");
  } else {
    document.write("<th>" + daysOfWeek[i] + "</th>");
  }
}
document.write("</tr>");

for (var day = 1; day <= 30; day++) {
  if ((day - 1) % 7 === 0) document.write("<tr>");
  document.write("<td>" + day + "</td>");
  if (day % 7 === 0) document.write("</tr>");
}
// Complete the last row after day 30 with empty cells.
for (var empty = 0; empty < (7 - 30 % 7) % 7; empty++) {
  document.write("<td></td>");
}
document.write("</tr></table>");
