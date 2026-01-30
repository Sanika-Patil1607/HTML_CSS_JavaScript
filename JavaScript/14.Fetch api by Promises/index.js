let data=fetch('https://fakestoreapi.com/products')
.then((res)=>res.json())
.then((d)=>{
    let body=document.body;
    let section=document.createElement('section');
    d.map((item,index)=>{
        section.innerHTML+=`<div class='card'>
        <h2>Product Title:${item.title}</h2>
        <p>Product Price:${item.price}</p>
        <img src=${item.image} alt="Product Image"></div>`
    })
    body.appendChild(section);
})