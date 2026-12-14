/**
 * @param {number} x
 * @return {number}
 */
var reverse = function(x) {
     let rev = 0;

    while (x !== 0) {
        let digit = x % 10;
        x = Math.trunc(x / 10);

        if (rev > Math.floor((2147483647 - digit) / 10)) {
            return 0;
        }

        if (rev < Math.ceil((-2147483648 - digit) / 10)) {
            return 0;
        }

        rev = rev * 10 + digit;
    }

    return rev;
};