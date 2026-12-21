/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    let arr = s.trim().split(/\s+/) , ans=0
    for(let i = 0 ; i < arr[arr.length-1].length; i++){
        ans++
    }
    return ans
};