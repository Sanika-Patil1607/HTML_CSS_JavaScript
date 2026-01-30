let a=[1,2,3,4,5]
console.log(a);

let b=a.length
console.log(b);


let c=a.push(6,7,8);   //this is used add the elements in the existing array
console.log(c);


let d=a.pop();  //this function is used to delete the last element in the array
console.log(a);  


let e=a.unshift(0);  //inserts new elements at the start of an array, and returns the new length of the array.
console.log(a);

let f=a.shift();  //removes the first element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.
console.log(a);
  

let g=a.map((value,index)=>value*2)  //Calls a defined callback function on each element of an array, and returns an array that contains the results.
console.log(g);

let h=a.filter((value,index)=>value>5)  //returns the elements of an array that meet the condition specified in a callback function.
console.log(h);

let j=a.find((value,index)=>value>5) //returns the value of the first element in the array where predicate is true, and undefined otherwise.
console.log(j);

let k=a.some((value,index)=>value>5) //Determines whether the specified callback function returns true for any element of an array.

console.log(k)

let l=a.every((value,index)=>value>5) //Determines whether all the members of an array satisfy the specified test.
console.log(l);

let m=a.slice(1,4);
console.log(m);

let n=a.indexOf(2) //Returns the index of the first occurrence of a value in an array, or -1 if it is not present.
console.log(n);


let o=a.concat([8,9,10,11])  //concats another array to existing array
console.log(o);


let p=a.join(","); //Adds all the elements of an array into a string, separated by the specified separator string.
console.log(p);


let q=a.splice(1,5,0); //Removes elements from an array and, if necessary, inserts new elements in their place, returning the deleted elements.
console.log(a);


for (const arrindex in a){
    console.log(arrindex) //it gives the index number 
}

for (const arrindex of a){
    console.log(arrindex); //it gives the values in the array
}


let r=a.forEach((value,index)=>console.log(`${value}===${index}`))

let s=a.reverse()
console.log(s);

let t = a.join()
console.log(t);

let u = a.findIndex((value,index)=>value===7)
console.log(u);

let v = a.includes(7)
console.log(v);









