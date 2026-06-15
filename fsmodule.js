const fs = require('fs');

// fs.readFile("text.txt", "utf8", (error ,data)=>{

//     console.log(error , " <--- this is showing error ---> read data  ",data);
// });


//  const a= fs.readFileSync('text.txt');

//  console.log(a.toString()) // to access the data only ,, some time intentionaliy block 

 
// const data = fs.writeFile("text.txt"," This is the data ..",()=>{

//     console.log(" data is written ");
// }) // this is with a call back function 

const b = fs.writeFileSync("text.txt"," this data is written using writeFilesync")
 console.log("This is work on no blocking console module..")

 