/* Exercise 10.3 - Advanced Selectors
   Default output: Email and Password Again yellow, like the reference screenshot.
   To test :password separately, temporarily comment the nth-child line. */
function runAdvancedSelectors() {
    if (window.jQuery) {
        // $(':password').css('background-color', 'yellow');
        $('form :nth-child(4n)').css('background-color', 'yellow');
        $('label:contains("word")').css('color', 'black');
    } else {
        // Fallback so the exercise still displays when jQuery cannot load.
        document.querySelectorAll('form :nth-child(4n)').forEach(function (field) {
            field.style.backgroundColor = 'yellow';
        });
        document.querySelectorAll('form label').forEach(function (label) {
            if (label.textContent.indexOf('word') !== -1) label.style.color = 'black';
        });
    }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runAdvancedSelectors);
} else {
    runAdvancedSelectors();
}
