/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function(pairs) {
     let graph = new Map();
    let degree = new Map();

    // Build graph and calculate degrees
    for (let [u, v] of pairs) {
        if (!graph.has(u)) graph.set(u, []);
        graph.get(u).push(v);

        degree.set(u, (degree.get(u) || 0) + 1);
        degree.set(v, (degree.get(v) || 0) - 1);
    }

    // Find starting node
    let start = pairs[0][0];

    for (let [node, deg] of degree) {
        if (deg === 1) {
            start = node;
            break;
        }
    }

    let path = [];

    // Hierholzer's DFS
    function dfs(node) {
        let neighbors = graph.get(node);

        while (neighbors && neighbors.length > 0) {
            let next = neighbors.pop();
            dfs(next);
        }

        path.push(node);
    }

    dfs(start);

    // Reverse path
    path.reverse();

    // Convert nodes into pairs
    let ans = [];

    for (let i = 0; i < path.length - 1; i++) {
        ans.push([path[i], path[i + 1]]);
    }

    return ans;
};