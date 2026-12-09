
var WordDictionary = function() {
    this.root = {};
};

/** 
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function(word) {
   let curr = this.root;

    for (let ch of word) {
        if (!curr[ch]) {
            curr[ch] = {};
        }
        curr = curr[ch];
    }

    curr.isEnd = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function(word) {
        function dfs(node, index) {

        if (index === word.length) {
            return node.isEnd === true;
        }

        let ch = word[index];

        if (ch === '.') {
            for (let key in node) {
                if (key !== "isEnd" && dfs(node[key], index + 1)) {
                    return true;
                }
            }
            return false;
        }

        if (!node[ch]) return false;

        return dfs(node[ch], index + 1);
    }

    return dfs(this.root, 0);
};

/** 
 * Your WordDictionary object will be instantiated and called as such:
 * var obj = new WordDictionary()
 * obj.addWord(word)
 * var param_2 = obj.search(word)
 */