let body=document.body;
let section=document.createElement('section');
section.className='secClass';
section.id='sec';
section.style.background='orange';
section.innerHTML+=`<h1>Hello</h1>`
body.appendChild(section);
