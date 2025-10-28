//let a=[a:1,b:2,c:3]
//let b=[a:5,b:6,c:7]
//let c=[]
//let d=[a,b,c,"24drff6","tgrfguguh","r6yth8"]
//a.pop();
//console.log("a[4]") 
//let array1 = [1, 2, 3];
//let array2 = [4, 5, 6];
//let array3 = [7, 8, 9];
//console.log("Original Arrays:");
//console.log("Array 1:", array1);
//console.log("Array 2:", array2);
//console.log("Array 3:", array3);
//let newArray = [];
//newArray.push(array1.pop());
//newArray.push(array2.pop());
//newArray.push(array3.pop());
//console.log("\nPopped Values:");
//console.log(newArray);
//array1 = array1.concat(newArray);
//console.log("\nUpdated Array 1:");
//console.log(array1);
//let a=[19,12,16,17,78]
//if (a[]% i === 0) return false;
 // }
 // return true;
 // console.log(a[])
 //let a=[12,13,14,15,20]
//function isPrime(num) {
  //if (a <= 1) return false;
  //or (let i = 2; i <= Math.sqrt(num); i++) {
    //if (a % i === 0) return false;
  //}
  ////return true;
//}

//for (let i = 2; i <= 50; i++) {
  //if (isPrime(i)) 
    //console.log(i);
//}
//function isPrime(num) {
  //if (num < 2) return false;
  //for (let i = 2; i <= Math.sqrt(num); i++) {
    //if (num % i === 0) return false;
  //}
  //return true;
//}

//function printPrimes(arr) {
  //const primeNumbers = arr.filter(isPrime);
  //console.log(primeNumbers);
//}
//const arr = [19,17,16,14,2222,21];
//console.log("Prime numbers in the array:");
//printPrimes(arr);
//let a=[48,12,66 ,68 ,01]
//function arrayalter(arr){
 // let a=[];

    //for (let i = 0; i < arr.length; i += 2){
    //  a.push(arr[i])
    //}
   // return a;
//}

//const arr = [48, 12, 66, 68, 01];
//console.log(swapAlternate(arr)); 
//function linearSearch(arr, target) {
  //for (let i = 0; i < arr.length; i++) {
    //if (arr[i] === target) {
      //return i; // return index of target element
    //}
  //}
  //return -1; // return -1 if target element not found
//}

//const arr = [15,25,26,45,66,78,11];
//console.log(linearSearch(arr,78 )); 
//console.log(linearSearch(arr,10 ));
//function findGreatest(arr) {
  //return Math.max(...arr);
//}

//const arr = [4, 2, 9, 6, 5, 1, 8, 3, 7];
//console.log(findGreatest(arr));
//function findsmallest(arr) {
  //return Math.min(...arr);
//}

//const arr = [4, 2, 9, 6, 5, 1, 8, 3, 7];
//console.log(findsmallest(arr)); 
//function findSecondGreatest(arr) {
  //arr.sort((a, b) => b - a);
  //return arr[1];
//}

//const arr = [4, 2, 9, 6, 5, 1, 8, 3, 7];
//console.log(findSecondGreatest(arr)); 
//const arr=[2,3,4,5,6,7.1]
//arr.sort((a, b) => b - a);
//n-i-1;
//console.log(arr);
//functon reverseArray(arr0){
  //l//et left=0,right=arr0.length
//}


//function reverseArray(arr){
  //let n=arr.length;
  //for (let i = 0; i <arr.length/2; i++) {
    //let temp=arr[i];
    //arr[i]=arr[n-i-1];
    //arr[n-i-1]=temp;
// }
//}
//const arr=[1,2,3,4,5,6]
//reverseArray(arr);
//console.log(arr.join(""))

//function reverseArray(arr){
  //arr.reverse();
//}
//const arr=[1,2,3,4,5,6]
//reverseArray(arr);
//console.log(arr.join(""))

//function findMajorityElement(arr){
  //arr.sort((a, b) => a- b);
  //return arr[Math.floor(arr.length/2)]
//}
//const arr=[2,3,4,5,7,8,1,1,2,2,2,2]
//console.log(findMajorityElement(arr))
//function reverseString(str) {
    //let stack = [];
    //for (let char of str) {
        //stack.push(char);
    //}
    //let reversedStr = "";
    //while (stack.length > 0) {
        //reversedStr += stack.pop();
    //}
    //return reversedStr;
//}

//console.log(reverseString("Hello World!"));
//function reverse(str) {
    //let arr = [];
    //for (a = 0; a< str.length; i++) {
        //stack.push(str[i]);
    //}
    //let reversedStr = "";
    //for (let i = 0; i < stack.length; i++) {
        //reversedStr += stack.pop();
    ////}
    //return reversedStr;
//}

//console.log(reverseString("NIT"));
let arr=[45,55,124,46.58];
let sum=0;
for(let i=0;i<arr.length;i++){
  sum +=arr[i];
}
console.log("sum of all elements:",sum)
function arraySum2(arr){}