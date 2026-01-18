const input=document.querySelector('input')
input.addEventListener("change",async(e)=>{
    const file=e.target.files[0]
  
    const xhr=new XMLHttpRequest()
    xhr.open("POST","http://192.168.1.21/",true)
    xhr.setRequestHeader("filename",file.name)
    xhr.addEventListener('load',(e)=>{
// console.log(e)
// console.log(xhr.response)
    })
    xhr.upload.addEventListener('progress',(e)=>{
        console.log(`${(e.loaded/e.total)*100}%`)
    })
    xhr.send(file)
    // const data=await res.text()
    // console.log(data)
})