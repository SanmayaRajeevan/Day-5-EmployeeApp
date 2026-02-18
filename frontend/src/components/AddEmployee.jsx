import { Button, TextField, Typography } from "@mui/material";
import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddEmp = () => {
  var [inputs, setInputs] = useState({
    Name: "",
    Place: "",
    Dep: "",
    Contact: "",
    email: "",
  });
  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
    console.log(inputs);
  };
  var navigate = useNavigate();
  const submitHandler = () => {
    axios
      .post("http://localhost:3005/", inputs)
      .then((res) => {
        console.log(res);
        alert(res.data);
        navigate('/')
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div>
      <Typography variant="h3">Welcome to Employee Form</Typography>
      <br />
      <br />
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Name"
        name="Name"
        onChange={inputHandler}
        value={inputs.Name}
      />{" "}
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Place"
        name="Place"
        onChange={inputHandler}
        value={inputs.Place}
      />{" "}
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Department"
        name="Dep"
        onChange={inputHandler}
        value={inputs.Dep}
      />{" "}
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Contact Number"
        type="number"
        name="Contact"
        onChange={inputHandler}
        value={inputs.Contact}
      />{" "}
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Email"
        type="email"
        name="email"
        onChange={inputHandler}
        value={inputs.email}
      />{" "}
      <br />
      <br />
      <Button variant="contained" onClick={submitHandler}>
        Submit
      </Button>
    </div>
  );
};

export default AddEmp;


