// Solution for Exercise 8.10
const order={product:'Self-Portrait in a Straw Hat',price:15,quantity:2,total(){return this.price*this.quantity}};document.write('<p>'+order.product+' x '+order.quantity+' = $'+order.total()+'</p>');
