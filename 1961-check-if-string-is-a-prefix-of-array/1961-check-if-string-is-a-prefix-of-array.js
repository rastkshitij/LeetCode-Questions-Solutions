/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
  let mStr = ''
    let i = 0;
    while(i < words.length){
        mStr+=words[i]
        if(mStr==s) return true
        i++
    }
    return false

};