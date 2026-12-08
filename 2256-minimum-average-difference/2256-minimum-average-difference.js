/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    let rightSum = 0 , leftSum = 0 , ans = -1 , min = Infinity , n = nums.length;
    let i = 0;
    for(let i = 0 ; i < n  ; i++) rightSum += nums[i]
    while(i < n){
        leftSum += nums[i] ,rightSum-= nums[i]
        let leftAvg = Math.floor((leftSum) / (i+1))
        let rightAvg = (i === n - 1)
            ? 0
            : Math.floor(rightSum / (n - i - 1));
        let temp = Math.abs(leftAvg - rightAvg);
        if(temp < min){
            min = temp
            ans = i
        }
        i++
    }
    return ans
};