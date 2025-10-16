function createCounter() {
  let count = 0;
  return function() {
    count++;
    console.log("Function called", count, "times");
  };
}

const counter = createCounter();

counter(); 
counter(); 
counter(); 
counter();