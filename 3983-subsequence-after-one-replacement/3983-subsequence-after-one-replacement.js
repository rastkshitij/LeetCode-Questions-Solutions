/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    const n = s.length;
    const m = t.length;

    if (n > m) return false;

    // Earliest matching position of every prefix
    let prefix = new Array(n + 1).fill(-1);
    let j = 0;

    prefix[0] = -1;

    for (let i = 0; i < n; i++) {
        while (j < m && s[i] !== t[j]) {
            j++;
        }

        if (j === m) break;

        prefix[i + 1] = j;
        j++;
    }

    // Latest matching position of every suffix
    let suffix = new Array(n + 1).fill(-1);
    j = m - 1;

    suffix[n] = m;

    for (let i = n - 1; i >= 0; i--) {
        while (j >= 0 && s[i] !== t[j]) {
            j--;
        }

        if (j < 0) break;

        suffix[i] = j;
        j--;
    }

    // Already a subsequence
    if (prefix[n] !== -1) return true;

    // Try replacing each character
    for (let i = 0; i < n; i++) {
        let prefixValid = (i === 0 || prefix[i] !== -1);
        let suffixValid = (i === n - 1 || suffix[i + 1] !== -1);

        if (!prefixValid || !suffixValid) continue;

        let left = prefix[i];
        let right = suffix[i + 1];

        // At least one available position for replacement
        if (right - left > 1) {
            return true;
        }
    }

    return false;
};