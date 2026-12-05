// Lab 08 - Exercise 8.3: External JavaScript
// Tách mã JavaScript ra khỏi HTML giúp dễ bảo trì.
window.helloLab08 = function helloLab08() {
  var count = 1;
  var result = "this text was written from JS\nCount = " + count;
  count++;
  var output = "\nCount = " + count;
  return result + output;
};
