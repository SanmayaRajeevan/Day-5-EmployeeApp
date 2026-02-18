var mongoose = require("mongoose");
var empSchema = mongoose.Schema({
    Name: String,
    Place: String,
    Dep: String,
    Contact: Number,
    email: String

});

var empModel = mongoose.model("employee", empSchema);
module.exports = empModel;