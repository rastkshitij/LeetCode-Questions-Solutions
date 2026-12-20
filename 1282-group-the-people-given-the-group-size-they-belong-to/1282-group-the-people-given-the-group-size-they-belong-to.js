/**
 * @param {number[]} groupSizes
 * @return {number[][]}
 */
var groupThePeople = function(groupSizes) {
    let map = new Map();
    let ans =[]
    for(let i = 0 ; i < groupSizes.length; i++){
        if(map.has(groupSizes[i])){
            map.get(groupSizes[i]).push(i)
        } else {
            map.set(groupSizes[i] , [i])
        }
    }
    for(let [size, people] of map){
        let temp= []
        for(let person of people){
            temp.push(person)
            if(temp.length === size){
                ans.push([...temp])
                temp = []
            }
        }
    }
    return ans
};