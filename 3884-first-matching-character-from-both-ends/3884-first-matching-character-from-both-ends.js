/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    let i = 0;
    while(i < s.length && s.length - i -1 >=0){
        if(s[i] === s[s.length-i-1]) {return i}
        i++
    }
    return -1
};