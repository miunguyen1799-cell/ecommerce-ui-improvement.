// Exercise 10.3 — Advanced Selectors
// Uncomment this line to highlight both password fields (first screenshot).
// $(':password').css('background-color', 'yellow');

// Highlight every fourth child inside the form (second screenshot).
$('form :nth-child(4n)').css('background-color', 'yellow');

// Change the color of label text containing "word".
$('label:contains("word")').css('color', 'black');
