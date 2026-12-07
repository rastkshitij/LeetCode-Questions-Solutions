/**
 * @param {number[][]} graph
 * @return {number[][]}
 */
var allPathsSourceTarget = function(graph) {
    function dfs (s , d , isVis , ans , cur ){
        isVis[s] = true;
        cur.push(s);
        if(s=== d) {
            ans.push([...cur]);
            cur.pop();
            isVis[s] = false;
            return;
        }
        for(let i = 0 ; i < graph[s].length; i++){
             let next = graph[s][i];

            if (!isVis[next]) {
                dfs(next, d, isVis, ans, cur);
            }
        }
        isVis[s] = false; 
        cur.pop();
    }
    let isVis = new Array(graph.length).fill(false);
    let ans = []
    dfs(0 , graph.length  - 1 , isVis , ans  , []);
    return ans
};