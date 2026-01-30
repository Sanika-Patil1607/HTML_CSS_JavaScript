let a=document.getElementById('h1');
a.style.color='crimson';

let b=document.getElementsByClassName('pc1');
for (let i=0;i<b.length;i++){
    b[i].style.color='blue'
}
let c=document.getElementsByTagName('p')
for (let i=0;i<c.length;i++){
    c[i].style.background='grey'

}


let d=document.querySelector('.pc1');
for (let i=0;i<d.length;i++){
    d[i].style.background=''
}
