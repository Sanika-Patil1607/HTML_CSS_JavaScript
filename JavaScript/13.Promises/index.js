let job=true;
let pro=new Promise((reslove,reject)=>{
if(job){
    reslove("Job is done")

}
else{
    reject("Job is failed")
}
})
pro.then((res)=>console.log(res))
pro.catch((err)=>console.log(err))
pro.finally(()=>console.log("The Promise is settled"))
