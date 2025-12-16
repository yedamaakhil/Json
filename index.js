/**********************        GET        ****************************/

// const URL = "http://localhost:3000/students";

// let options = {
//     "method" : "GET"
// }

// fetch(URL,options)
// .then((res)=>res.json())
// .then((data)=>{
//     console.log(data);
    
// })


/************************    DELETE       *****************************/


// const URL = "http://localhost:3000/students/2";

// let options = {
//     "method" : "DELETE"
// }

// fetch(URL,options)
// .then((res)=>{
//     if(res.ok){
//         console.log(res.status," -> ",res.statusText); 
//     }    
// })



/***********************       POST        ****************************/


// fetch("http://localhost:3000/students",{
//     "method":"POST",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify({

//         "id":"4",
//         "Name":"Akhil",
//         "course":"HTML"

//     })
// })
// .then(res=>{
//     if(res.ok){
//         console.log(res.status,res.statusText); 
//     }
// }).catch(data=>console.log(data))


/***********************       PUT         **************************/


// fetch("http://localhost:3000/students/4",{
//     "method":"PUT",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify({

//         "id":"4",
//         "Name":"Akhil",
//         "course":"HTML"

//     })
// })
// .then(res=>{
//     if(res.ok){
//         console.log(res.status,res.statusText); 
//     }
// }).catch(data=>console.log(data))



/*******************        PATCH       *************************/


// fetch("http://localhost:3000/students/4",{
//     "method":"PATCH",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify({

//         "id":"4",
//         "Name":"Akhil",
//         "course":"HTML"

//     })
// })
// .then(res=>{
//     if(res.ok){
//         console.log(res.status,res.statusText); 
//     }
// }).catch(data=>console.log(data))


/***********  DELETE ALL  **********/


// fetch("http://localhost:3000/students",{ "method":"GET"})
// .then(res=>res.json())
// .then(data=>{
//     console.log(data);
//     for(let i = 0 ; i < data.length; i++){
//         console.log(data[i]);
        
//         fetch(`http://localhost:3000/students/${data[i].id}`,{"method":"DELETE"})
//         .then(res=>{
//             if(res.ok){
//                 console.log(res.status," ",res.statusText);
//             }
//         })
//     }
// })


/************  POST ALL  ****************/

// let data = [
//     {
//         "id":"1",
//         "name":"Akhil"
//     },
//     {
//         "id":"2",
//         "name":"Balls"
//     },
//     {
//         "id":"3",
//         "name":"Kalyan"
//     },
//     {
//         "id":"4",
//         "name":"Rabbs"
//     },
//     {
//         "id":"5",
//         "name":"Blacky"
//     }
// ]

// let URL = "http://localhost:3000/students"

// let options = {
//     "method":"POST",
//     "headers":{
//         "Content-Type":"application/json"
//     }
// }

// for(i = 0; i < data.length; i++){
//     let obj = data[i];
//     options.body=JSON.stringify(obj);
//     fetch(URL,options)
//     .then(res=>{
//         if(res.ok){
//             console.log(res.status,res.statusText);
//         }
//     })
// }