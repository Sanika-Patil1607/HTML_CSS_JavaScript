let request=new XMLHttpRequest()  //Creates an AJAX object to talk with the server.
request.open('GET','https://fakestoreapi.com/products')
request.send(); //Sends the request to the server.
request.onload=function(){
    let data=JSON.parse(request.response)
    let body=document.body
    let section=document.createElement('section')
    data.map((item,index)=>{
        section.innerHTML+=
        `<div class="cards">
        <div>${item.title}</div>
        </div>`
    })
    body.appendChild(section) //Adds the section to the webpage.
}