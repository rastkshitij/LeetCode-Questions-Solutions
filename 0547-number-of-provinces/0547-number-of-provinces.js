/**
 * @param {number[][]} isConnected
 * @return {number}
 */
 class disJointSet{
    constructor(v){
        this.rank = new Array(v).fill(0);
        this.parent =  new Array(v);
        for(let i = 0 ; i < v ; i++){
            this.parent[i] = i;
        }
    }
    union(u , v){
        let ul_u = this.findByParent(u);
        let ul_v = this.findByParent(v);
        if(ul_u === ul_v) return
        if(this.rank[ul_u] > this.rank[ul_v]) this.parent[ul_v] = ul_u;
        else if( this.rank[ul_v] >this.rank[ul_u]) this.parent[ul_u] = ul_v;
        else{
            this.parent[ul_u] = ul_v
            this.rank[ul_v]++
        }
    }
    findByParent(u){
         if (u === this.parent[u]) return u;
    return (this.parent[u] = this.findByParent(this.parent[u]));

    }
 }
var findCircleNum = function(isConnected) {
    let tolProv = isConnected.length;
    let obj = new disJointSet(isConnected.length)
    for(let i = 0 ; i < isConnected.length ; i++){
        for(let j = 0 ; j <isConnected[i].length ; j++){
            if(isConnected[i][j] === 1 && obj.findByParent(i) != obj.findByParent(j)){
                obj.union(i , j);
                tolProv--
            }
        }
    }
    return tolProv
    };