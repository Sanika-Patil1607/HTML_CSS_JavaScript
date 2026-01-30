let grandparent=document.getElementById('grandparent');
grandparent.addEventListener('click',()=>{
    grandparent.style.backgroundColor='red';
})

let parent=document.getElementById('parent');
parent.addEventListener('click',()=>{
    parent.style.backgroundColor='blue';
})

let child=document.getElementById('child');
child.addEventListener('click',()=>{
   child.style.backgroundColor='green';
})