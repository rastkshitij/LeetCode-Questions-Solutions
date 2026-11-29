/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function(n, restrictions, requests) {
       let parent = Array.from({length: n}, (_, i) => i);
    let rank = Array(n).fill(0);

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    function union(x, y) {
        let px = find(x);
        let py = find(y);

        if (px === py) return;

        if (rank[px] < rank[py]) {
            parent[px] = py;
        } 
        else if (rank[px] > rank[py]) {
            parent[py] = px;
        } 
        else {
            parent[py] = px;
            rank[px]++;
        }
    }

    let result = [];

    for (let [u, v] of requests) {

        let pu = find(u);
        let pv = find(v);

        // Already connected
        if (pu === pv) {
            result.push(true);
            continue;
        }

        let valid = true;

        // Check restrictions
        for (let [x, y] of restrictions) {

            let px = find(x);
            let py = find(y);

            if (
                (pu === px && pv === py) ||
                (pu === py && pv === px)
            ) {
                valid = false;
                break;
            }
        }

        if (valid) {
            union(pu, pv);
            result.push(true);
        } else {
            result.push(false);
        }
    }

    return result;
};