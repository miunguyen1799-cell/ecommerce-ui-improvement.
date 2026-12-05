/* Exercise 9.2 — DOM Family Relations */
var first = document.getElementById("first");
console.log("firstChild:", first.firstChild);
console.log("nextSibling:", first.firstChild.nextSibling);
console.log("parentNode:", first.parentNode);
var stories = document.getElementById("stories");
for (var i = 0; i < stories.childNodes.length; i++) {
    var child = stories.childNodes[i];
    console.log("child " + i + " =" + child + " nodeType=" + child.nodeType);
    if (child.nodeType !== 3 && child.nodeType === 1) {
        child.style.backgroundColor = "green";
    }
}
