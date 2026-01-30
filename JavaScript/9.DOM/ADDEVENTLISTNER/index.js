let a=document.querySelector("#dark");
a.addEventListener('click',()=>{
    document.body.style.background='black';
    document.body.style.color='white';

})

let b=document.querySelector("#light");
b.addEventListener('dblclick',()=>{
    document.body.style.background='white';
    document.body.style.color='black';
})