// Solution for Exercise 8.9
function tax(price){return price*.05}function total(price,qty){return price*qty+tax(price*qty)}document.write('<p>Price: $15; Qty: 2</p><p>Total with 5% tax: $'+total(15,2).toFixed(2)+'</p>');
