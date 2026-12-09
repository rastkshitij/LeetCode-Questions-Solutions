/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function(s, sub, mappings) {
    let map  = new Map();
    for(let [oldCh , newCh] of mappings){
       if(!map.has(oldCh)) {
        map.set(oldCh, []);
        }
        map.get(oldCh).push(newCh)
    }
   let i = 0 , j = sub.length;
   while(j <= s.length ){
    let temp = s.substring(i , j);
    let k = 0
    let valid = true;
   while (k < temp.length) {
    if (temp[k] === sub[k]) {
        k++;
    } 
    else if (map.has(sub[k]) && map.get(sub[k]).includes(temp[k])) {
        k++;
    } 
    else {
        valid = false;
        break;
    }
}
    if (valid) return true;
i++ , j++
   }
   return false
};