/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
  //brute force
  let ans =0;
  for(let i = 0 ;i < nums.length ; i++){
    let max = nums[i];
    let min = nums[i];
    for(let j = i; j < nums.length ; j++){
        max = Math.max(max , nums[j]);
        min = Math.min(min , nums[j]);
        ans+= max - min
    }
  }  
  return ans
};