let numbers=[];
for (let i = 51; i <= 99; i++) {
  if (numbers[i] % 2 !== 0) {
   numbers.push(i); 
  }
}
console.log(numbers);