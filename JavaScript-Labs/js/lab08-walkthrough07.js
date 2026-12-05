/* Exercise 8.7: Array and loop calendar */
var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");
document.write("<p>daysOfWeek: " + daysOfWeek.join(", ") + "</p>");
document.write("<table class='lab-calendar' border='1'><thead><tr>");
for (var i = 0; i < daysOfWeek.length; i++) {
  var day = daysOfWeek[i].length < 4 ? daysOfWeek[i] : "<em>" + daysOfWeek[i] + "</em>";
  document.write("<th scope='col'>" + day + "</th>");
}
document.write("</tr></thead><tbody>");
for (var date = 1; date <= 30; date++) {
  if ((date - 1) % 7 === 0) document.write("<tr>");
  document.write("<td>" + date + "</td>");
  if (date % 7 === 0) document.write("</tr>");
}
var remaining = 7 - (30 % 7);
for (var blank = 0; blank < remaining; blank++) document.write("<td></td>");
document.write("</tr></tbody></table>");
