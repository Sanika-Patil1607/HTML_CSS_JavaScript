// async and await in JavaScript
// Used to handle asynchronous code (like API calls, timers) easily.
// async
//Makes a function return a Promise
//Used before a function

async function fetchData(){
    return "Hello"
}

// await
// Waits for a Promise to resolve
// Used inside async function

async function getData() {
  let response = await fetch("https://fakestoreapi.com/products");
  let data = await response.json();
  console.log(data);
}
