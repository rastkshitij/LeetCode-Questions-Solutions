/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
const gcd = (x, y) => {
        while (y !== 0) {
            [x, y] = [y, x % y];
        }
        return x;
    };

    const lcm = (x, y) => (x / gcd(x, y)) * y;

    const ab = lcm(a, b);
    const bc = lcm(b, c);
    const ac = lcm(a, c);
    const abc = lcm(ab, c);

    const count = (x) => {
        return Math.floor(x / a) +
               Math.floor(x / b) +
               Math.floor(x / c) -
               Math.floor(x / ab) -
               Math.floor(x / bc) -
               Math.floor(x / ac) +
               Math.floor(x / abc);
    };

    let low = 1;
    let high = 2 * Math.min(a, b, c) * n;

    while (low < high) {
        let mid = Math.floor(low + (high - low) / 2);

        if (count(mid) >= n) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }

    return low;
};