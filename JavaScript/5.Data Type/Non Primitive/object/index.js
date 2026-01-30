//object->1.literals

let emp={
    eName:"Peter Parker",
    eSal:50000,
    eDesg:"Photographer",
    ePlace:{
        ecity:"New York",
    }
}

emp.ePlace.ePin="560007";  //Destructuring-means accessing the data from the object

console.log(emp)
console.table(emp);
console.log(emp.eName)


//using new keyword

let stu=new Object()
stu.SID=101
stu.SName="Harry Potter"
stu.SMarks=450
stu.SGrade="A"

console.log(stu);

//using constructor function

function car(name,model){
    this.name=name
    this.model=model
}

let c1=new car("Hyundai","venue")
let c2=new car("kia","seltos")
let c3=new car("Tata","nexon")

console.log(c1)
console.log(c2)
console.log(c3)





