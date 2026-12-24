/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFill = function(image, sr, sc, color) {
    if(image[sr][sc] === color ) return image;
    solve(image , sr , sc , color , image[sr][sc]);
    return image
}; 
function solve(image , i , j , color , oriColor){
    if(i < 0 || j< 0 || i >= image.length || j >= image[0].length || image[i][j] !== oriColor) return 
    image[i][j] = color;
    solve(image, i - 1 , j , color, oriColor);
    solve(image , i , j -1 , color, oriColor);
    solve(image ,  i+ 1 , j , color , oriColor);
    solve(image , i , j +1 , color, oriColor);
}