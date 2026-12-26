/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
 let bulb = new Array(101).fill(0);
for(let i = 0 ; i <  bulbs.length ; i++){
       if(bulb[bulbs[i]] === 0){
            bulb[bulbs[i]] = 1;
        } else {
            bulb[bulbs[i]] = 0;
        }
}
let ans = []
for(let i = 0 ;  i < bulb.length ; i++){
     if(bulb[i] === 1) ans.push(i);
}
return ans 
};