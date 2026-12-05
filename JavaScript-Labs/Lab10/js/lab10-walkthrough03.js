/* Exercise 10.3 — Advanced Selectors: highlight password fields. */
function runAdvancedSelectors() {
    if (window.jQuery) {
        $(':password').css('background-color', 'yellow');
    } else {
        document.querySelectorAll('input[type="password"]').forEach(function (field) {
            field.style.backgroundColor = 'yellow';
        });
    }
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runAdvancedSelectors);
} else {
    runAdvancedSelectors();
}
