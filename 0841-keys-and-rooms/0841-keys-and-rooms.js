/**
 * @param {number[][]} rooms
 * @return {boolean}
 */
var canVisitAllRooms = function(rooms) {
    function dfs (node , isvisited , list){
        isvisited[node] = true;
        for(let i = 0 ; i < list[node].length; i++){
           if(!isvisited[list[node][i]]) {dfs(list[node][i] , isvisited, list);}
        }
    }
    let isvis = new Array(rooms.length).fill(false);
    // for(let i =0 ; i < rooms.length ; i++){
    //     dfs( ,isvis , rooms)
    // }
    dfs(0 ,isvis , rooms)
    for(let i = 0 ; i < isvis.length;i++){
        if(isvis[i]=== false ){
            return false
        }
    }
    return true
};