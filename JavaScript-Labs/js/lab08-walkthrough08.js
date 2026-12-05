/* Exercise 8.8: Function and variable scope */
var boxClass = "movingDiv";
function outputBox(num) {
  var box = "<div class='" + boxClass + "' id='div" + num + "'>";
  box += "This is div " + num;
  box += "</div>";
  return box;
}
function demonstrateLocalScope() {
  try { return box; }
  catch (error) { return error.name + ": " + error.message; }
}
