/* Lab 08 — Exercise 8.5: Using the Browser Console.
   Keep hello.js unchanged for Exercises 8.3–8.4. */
console.log("script within the <head> element");
console.warn("oh no this is a warning");
console.error("panic!! error!!");

document.addEventListener("DOMContentLoaded", function () {
  var button = document.getElementById("trigger-error");
  button.addEventListener("click", function () {
    // Deliberate typo, matching the exercise: see ReferenceError in DevTools.
    doccumment.write("this text was written from JS");
  });
});
