/* Exercise 9.2 — DOM Family Relations
   Chạy các lệnh dưới đây trong Browser Console để xem quan hệ DOM:
   document.getElementById("first")
   document.getElementById("first").firstChild
   document.getElementById("first").firstChild.nextSibling
   document.getElementById("first").parentNode
*/
var stories = document.getElementById("stories");
for (var i = 0; i < stories.childNodes.length; i++) {
    console.log("child " + i + " = " + stories.childNodes[i] +
                " nodeType = " + stories.childNodes[i].nodeType);
    if (stories.childNodes[i].nodeType == 1) {
        stories.childNodes[i].style.backgroundColor = "green";
    }
}
