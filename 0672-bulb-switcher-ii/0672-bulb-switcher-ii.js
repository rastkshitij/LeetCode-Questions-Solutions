/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function(n, presses) {
   let m = Math.min(n, 12);
    let set = new Set();

    for (let mask = 0; mask < 16; mask++) {
        let count = 0;

        for (let b = 0; b < 4; b++) {
            if (mask & (1 << b)) {
                count++;
            }
        }

        if (count > presses || (presses - count) % 2 !== 0) {
            continue;
        }

        let state = "";

        for (let i = 1; i <= m; i++) {
            let on = 1;

            if (mask & 1) on ^= 1;

            if (i % 2 === 0 && (mask & 2)) on ^= 1;

            if (i % 2 === 1 && (mask & 4)) on ^= 1;

            if ((i - 1) % 3 === 0 && (mask & 8)) on ^= 1;

            state += on;
        }

        set.add(state);
    }

    return set.size;  
};