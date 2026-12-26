/**
 * // Definition for a _Node.
 * function _Node(val, neighbors) {
 *    this.val = val === undefined ? 0 : val;
 *    this.neighbors = neighbors === undefined ? [] : neighbors;
 * };
 */

/**
 * @param {_Node} node
 * @return {_Node}
 */
var cloneGraph = function(node) {
        if (node === null) return null;

    const map = new Map();
    map.set(node, new _Node(node.val));

    const q = [node];
    while (q.length !== 0) {
        const temp = q.shift();

        for (const neighbor of temp.neighbors) {
            if (!map.has(neighbor)) {
                map.set(neighbor, new _Node(neighbor.val));
                q.push(neighbor);
            }
            map.get(temp).neighbors.push(map.get(neighbor));
        }
    }

    return map.get(node);
};