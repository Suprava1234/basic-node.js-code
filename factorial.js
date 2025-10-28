//let num = 15;  
//let fact = 1;

//for (let i = 1; i <= num; i++) {
   // fact *= i;
//}
//console.log(fact);
//function factorial(n){
   // if(n===0||n===1){
        //return 1;
    //}
    //return n* factorial(n-1);
//}
//console.log fibo(n); 
function fibo(n){
    if(n===0||n===1){
        return 1;
    }
    return fibo(n-1)+fibo(n-2);
}
console.log(fibo(10)); 