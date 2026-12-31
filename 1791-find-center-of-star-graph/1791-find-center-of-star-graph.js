/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    let map = new Map()
   for(let  [ u , v ] of edges){
    map.set(u , (map.get(u) || 0) +1)
    map.set(v , (map.get(v) || 0) +1)
   }
   let ans = 0 , count = -1
   for(let key of map.keys()){
    if(map.get(key) >count){
        count = map.get(key);
        ans = key
    }
   } 
   return ans
};