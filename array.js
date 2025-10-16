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
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; // return index of target element
    }
  }
  return -1; // return -1 if target element not found
}

const arr = [15,25,26,45,66,78,11];
console.log(linearSearch(arr,78 )); 
console.log(linearSearch(arr,10 ));
