/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
    const n = nums.length;

    let left = new Array(n).fill(1);
    let right = new Array(n).fill(1);

    let ans = 2;

    // Longest arithmetic subarray ending at each index
    for (let i = 1; i < n; i++) {
        left[i] = 2;

        if (i >= 2 && nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
            left[i] = left[i - 1] + 1;
        }

        ans = Math.max(ans, left[i]);
    }

    // Longest arithmetic subarray starting at each index
    for (let i = n - 2; i >= 0; i--) {
        right[i] = 2;

        if (i + 2 < n && nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    // Try replacing every element
    for (let i = 0; i < n; i++) {

        // Replace first element
        if (i === 0) {
            ans = Math.max(ans, right[1] + 1);
            continue;
        }

        // Replace last element
        if (i === n - 1) {
            ans = Math.max(ans, left[n - 2] + 1);
            continue;
        }

        // Extend from left or right
        ans = Math.max(ans, left[i - 1] + 1);
        ans = Math.max(ans, right[i + 1] + 1);

        // Join both sides
        let diff = nums[i + 1] - nums[i - 1];

        if (diff % 2 === 0) {
            let d = diff / 2;

            let l = 1;
            let r = 1;

            if (i >= 2 && nums[i - 1] - nums[i - 2] === d) {
                l = left[i - 1];
            }

            if (i + 2 < n && nums[i + 2] - nums[i + 1] === d) {
                r = right[i + 1];
            }

            ans = Math.max(ans, l + r + 1);
        }
    }

    return Math.min(ans, n);
};