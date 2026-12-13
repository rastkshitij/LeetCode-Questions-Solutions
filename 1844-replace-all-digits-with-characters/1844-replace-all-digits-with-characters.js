/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
   function shift(char , num){
    let newChar = (char.charCodeAt(0) - 97 + num) % 26;
    return String.fromCharCode(newChar + 97);
   } 
   let ans = '';
   for(let i = 0 ; i < s.length ; i = i + 2){
    ans+=s[i]
     if (i + 1 < s.length) {
            let newChar = shift(s[i], Number(s[i + 1]));
            ans += newChar;
    }
   } 
   return ans
};