/* Exercise 8.10: Constructor and objects */
function order(product, price, quantity) {
  this.product = product;
  this.price = price;
  this.quantity = quantity;
  this.total = function () { return this.price * this.quantity; };
  this.output = function () {
    document.write("<section class='order-box'>");
    document.write("<p>Product = " + this.product + "<br>Price = $" + this.price.toFixed(2) +
      "<br>Quantity = " + this.quantity + "<br>Total = $" + this.total().toFixed(2) + "</p>");
    document.write("</section>");
  };
}
var example1 = new order("Self Portrait in a Straw Hat", 15, 2);
var example2 = new order("Untitled #23", 10, 4);
example1.output();
example2.output();
