/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) {
    let adj = Array.from({length: numCourses} , ()=>[]);
    let indeg = new Array(numCourses).fill(0);
    let q = [] , count = 0;
    for(let [v , u] of prerequisites){
        adj[u].push(v);
    }
    for(let i = 0 ; i < adj.length ; i++){
        for(let j = 0 ; j < adj[i].length ; j++){
            indeg[adj[i][j]]++;
        }
    }
    for(let i = 0 ; i < indeg.length ; i++){
        if(indeg[i] === 0) q.push(i)
    }
    while(q.length !== 0){
        let temp = q.shift();
        count++;
        for(let neigh of adj[temp]){
            indeg[neigh]--;
            if(indeg[neigh] === 0) q.push(neigh)
        } 
    }
    return count===numCourses
};