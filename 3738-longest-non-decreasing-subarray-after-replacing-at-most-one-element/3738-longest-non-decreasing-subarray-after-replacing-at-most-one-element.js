/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
     let n = nums.length;

    let left = new Array(n).fill(1);
    let right = new Array(n).fill(1);

    // Longest non-decreasing subarray ending at i
    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }

    // Longest non-decreasing subarray starting at i
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let ans = Math.max(...left);

    // Try replacing each element
    for (let i = 0; i < n; i++) {
        let l = i > 0 ? left[i - 1] : 0;
        let r = i < n - 1 ? right[i + 1] : 0;

        // Replace nums[i] with a suitable value
        if (i > 0 && i < n - 1 && nums[i - 1] <= nums[i + 1]) {
            ans = Math.max(ans, l + 1 + r);
        }

        // Replace with a sufficiently large or small value
        ans = Math.max(ans, l + 1, r + 1);
    }

    return Math.min(ans, n); 
};