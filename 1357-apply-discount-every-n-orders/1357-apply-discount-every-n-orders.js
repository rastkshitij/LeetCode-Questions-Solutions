/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.count = 0;
    this.map = new Map();

    for (let i = 0; i < products.length; i++) {
        this.map.set(products[i], prices[i]);
    }
};

/** 
 * @param {number[]} product 
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function(product, amount) {
    this.count++;

    let bill = 0;

    for (let i = 0; i < product.length; i++) {
        bill += this.map.get(product[i]) * amount[i];
    }

    if (this.count % this.n === 0) {
        bill = bill * (100 - this.discount) / 100;
    }

    return bill;
};

/** 
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */