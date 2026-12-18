
/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
    const n = nums.length;

    const prefixNums = new Array(n + 1).fill(0);
    const prefixCost = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        prefixNums[i + 1] = prefixNums[i] + nums[i];
        prefixCost[i + 1] = prefixCost[i] + cost[i];
    }

    let prev = new Array(n + 1).fill(Infinity);
    prev[0] = 0;

    let answer = Infinity;

    for (let t = 1; t <= n; t++) {
        const curr = new Array(n + 1).fill(Infinity);

        const hull = [];
        let head = 0;

        function addLine(m, b) {
            while (hull.length - head >= 2) {
                const a = hull[hull.length - 2];
                const c = hull[hull.length - 1];

                const left =
                    (BigInt(c.b) - BigInt(a.b)) *
                    (BigInt(c.m) - BigInt(m));

                const right =
                    (BigInt(b) - BigInt(c.b)) *
                    (BigInt(a.m) - BigInt(c.m));

                if (left >= right) {
                    hull.pop();
                } else {
                    break;
                }
            }

            hull.push({ m, b });
        }

        function query(x) {
            while (hull.length - head >= 2) {
                const a = hull[head];
                const b = hull[head + 1];

                if (b.m * x + b.b <= a.m * x + a.b) {
                    head++;
                } else {
                    break;
                }
            }

            const line = hull[head];
            return line.m * x + line.b;
        }

        for (let i = t; i <= n; i++) {
            const j = i - 1;

            if (prev[j] !== Infinity) {
                addLine(-prefixCost[j], prev[j]);
            }

            const x = prefixNums[i] + k * t;

            if (hull.length > head) {
                curr[i] =
                    x * prefixCost[i] + query(x);
            }
        }

        prev = curr;
        answer = Math.min(answer, prev[n]);
    }

    return answer;
};
