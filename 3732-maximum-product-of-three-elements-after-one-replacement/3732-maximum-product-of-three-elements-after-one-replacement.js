/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
      let max1 = -Infinity;
    let max2 = -Infinity;
    let min1 = Infinity;
    let min2 = Infinity;

    for (let num of nums) {
        if (num > max1) {
            max2 = max1;
            max1 = num;
        } else if (num > max2) {
            max2 = num;
        }

        if (num < min1) {
            min2 = min1;
            min1 = num;
        } else if (num < min2) {
            min2 = num;
        }
    }

    let p1 = max1 * max2;
    let p2 = min1 * min2;
    let p3 = max1 * min1;
    let p4 = max1 * min2;
    let p5 = max2 * min1;
    let p6 = max2 * min2;

    let best = Math.max(
        Math.abs(p1), Math.abs(p2),
        Math.abs(p3), Math.abs(p4),
        Math.abs(p5), Math.abs(p6)
    );

    return best * 100000;
};