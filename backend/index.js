var express = require("express");
require("./db");
var emp = require("./model");
var cors = require("cors");

var app = express();
port = 3005;
//middleware
app.use(express.json());
app.use(cors());

// api
// to post data todb
app.post("/", async (req, res) => {
  try {
    await emp(req.body).save();
    res.send("Data added");
  } catch (error) {
    console.log(error);
  }
});
// get api
app.get("/", async (req, res) => {
  try {
    var employees = await emp.find();
    res.send(employees);
  } catch (error) {
    console.log(error);
  }
});

// delete api
app.delete("/:id", async (req, res) => {
  try {
    await emp.findByIdAndDelete(req.params.id);
    res.send("employee deleted");
  } catch (error) {
    console.log(error);
  }
});

app.put("/:id", async (req, res) => {
  try {
    var employee = await emp.findByIdAndUpdate(req.params.id,req.body);
    res.send("data updated")
  } catch (error) {
    console.log(error)
  }
});

// server connect
app.listen(port, () => {
  console.log(`Server is up and running in ${port}`);
});

