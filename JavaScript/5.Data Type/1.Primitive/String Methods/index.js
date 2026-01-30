let a="Hello World"
console.log(a,typeof(a)); // this function is used to tell about type of variable

let b=a.length
console.log(b);

let c=a.charAt(6);   //This function is used to tell about the character present at particular index
console.log(c);

let d=a.charCodeAt(0) // this function is used to display the ascii value of given index
console.log(d);

let e=a.toUpperCase()
console.log(e);

let f=a.toLowerCase()
console.log(f);

let g=a.startsWith('h')
console.log(g);

let h=a.endsWith('d');
console.log(h);

let i=a.includes('s');  //it will check whole string if given character is presnt in the given string or not
console.log(i);

let aa="  Hello  "
let j=aa.trim() //this function is used remove the space  at strating and ending in the result string
console.log(j);


let k=aa.trimStart() //this is used to remove space at starting
console.log(k);


let l=aa.trimEnd(); //this is used to remove space at end
console.log(l);


let m=a.repeat(10); //it will used to repeat the given string mention number of times
console.log(m);

let n=a.replace("World","Javascript")
console.log(n);

let o=a.concat("   how are u");
console.log(o);

let p=a.indexOf('W'); //this will returns the index of given character 
console.log(p);

let q=a.slice(0,5);  //this is used give the substring
console.log(q);

let r=a.split()
let rr=a.split('')
let rrr=a.split(' ')

console.log(r) //splits in arrays
console.log(rr) //it is used to splits the string as single character
console.log(rrr)


let s=a.substring(-1);
let ss=a.slice(-1);

console.log(s);
console.log(ss);















