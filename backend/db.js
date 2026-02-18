var mongoose = require("mongoose");

mongoose
//    .connect("mongodb+srv://test:test@cluster0.00effkt.mongodb.net/EmployeeDetailsApp?appName=Cluster0")
.connect("mongodb://localhost:27017/employeeDBMERN")   
.then(()=>{
    console.log("Connected to db");
   })
   .catch((err)=>{
    console.log(err);
   });
