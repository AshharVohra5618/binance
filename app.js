
var arr9 = [1,2,2,4,6,6,9,7,8,7]

// var arr = arr9.filter((number)=> arr9.indexOf(number,index) === index)
// console.log(arr)

// remove duplicate
let arr1 = arr9.filter((item, index) => arr9.indexOf(item) === index)

console.log(arr1);


// find duplicate items
var arr = arr9.filter((item, index)=>arr9.indexOf(item)!== index)
console.log(arr)


// smallest no
var arr10 = [38,78,65,34,3,8,53]
var  arr2 = arr10.filter((item, i )=>item < 8)
console.log(arr2)


// largest number
var arr3 = arr10.filter((no)=> no> 65)
console.log(arr3)


// second largest no
var arr4 = arr10.filter((item)=>item<78)
var arr5 = arr4.filter((small)=> small > 53)
console.log(arr5)