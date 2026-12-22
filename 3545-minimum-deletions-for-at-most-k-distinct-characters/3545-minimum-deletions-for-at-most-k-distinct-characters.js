/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
 let map = new Map();
 for(let i =0 ; i < s.length; i++){
    map.set(s[i] ,(map.get(s[i]) || 0) + 1)
 }
 let list = [];
 for(let [ch , freq] of map){
    list.push({ch: ch , freq : freq})
 } 
 if(list.length <= k || list.length ===0) return 0
 list.sort((a , b)=> b.freq - a.freq);
 let deletion= 0
 while(list.length> k){
    let ele = list.pop();
    deletion+= ele.freq
 }
 return deletion
};