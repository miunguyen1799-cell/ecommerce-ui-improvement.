/* Exercise 9.8 — Form Validation */
function init() {
    document.getElementById("sampleForm").addEventListener("submit", checkForEmptyFields);
}
window.addEventListener("load", init);
function checkForEmptyFields(e) {
    var errorArea = document.getElementById("errors");
    errorArea.className = "hidden";
    errorArea.textContent = "";
    var cssSelector = "input[type=text],input[type=password]";
    var fields = document.querySelectorAll(cssSelector);
    var fieldList = [];
    for (var i = 0; i < fields.length; i++) {
        if (fields[i].value == null || fields[i].value === "") {
            e.preventDefault();
            fieldList.push(fields[i]);
        }
    }
    var msg = "The following fields can't be empty: ";
    if (fieldList.length > 0) {
        var names = [];
        for (var j = 0; j < fieldList.length; j++) {
            names.push(fieldList[j].id);
        }
        errorArea.textContent = msg + names.join(",") + ",";
        errorArea.className = "visible";
    }
}
