let colors=['red','yello','green','orange','pink'];
let {firstColor,SecondColor,...otherColors}=colors;
console.log(firstColor);
console.log(SecondColor);
console.log(otherColors);

let Employee={
    eName:'Sanvi',
    eAge:22,
    eDept:'Python',
    eSalary:40000
}

let {eName,eAge,...otherEmps}=Employee
console.log(eName);
console.log(eAge);
console.log(otherEmps)