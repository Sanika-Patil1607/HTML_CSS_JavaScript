//Anonymous function-> is an function without a name

let sum=function(a,b){
    return a+b;

}
console.log(sum(5,3))


//Named function ->A named function is a function that has its own name.

function add(a,b){
    return a+b;
}

console.log(add(10,30));


//Function with expression->function expression means creating a function and storing it inside a variable.

let add1 = function(a, b) {
    return a + b;
};

console.log(add1(5, 10)); // Output: 15


//Immediate Invoke Function->An IIFE is a function that runs automatically as soon as it is defined. u don't need to call it separatly
(function(){
    console.log("I am an IIFE!!");
}
)();


//Arrow function in Javascript->An arrow function is a short and simple way to write functions in JavaScript.It uses the => (arrow) symbol.
let sayhi=()=>{
    console.log("hii!");
}
sayhi();


//Currying function->Currying means breaking a function with multiple arguments into many small functions, each taking one argument. at time

function add2(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
}

console.log(add2(2)(3)(4)); // Output: 9


