/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
let map = new Map();

    // Store value and its index
    for(let i = 0; i < nums.length; i++) {
        map.set(nums[i], i);
    }

    // Process operations sequentially
    for(let [oldVal, newVal] of operations) {
        let idx = map.get(oldVal);

        nums[idx] = newVal;

        map.delete(oldVal);
        map.set(newVal, idx);
    }

    return nums;
};