import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";

const ViewEmp = () => {
  var [emp, setEmp] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:3005/")
      .then((res) => {
        console.log(res);
        setEmp(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  var deleteHandler = (id) => {
    axios
      .delete(`http://localhost:3005/${id}`)
      .then((res) => {
        alert(res.data);
        window.location.reload();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div>
      <Typography variant="h3">Welcome to Employee Portal</Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Place</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Contact Number</TableCell>
              <TableCell>Email</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {emp.map((val, i) => {
              return (
                <TableRow>
                  <TableCell>{val.Name}</TableCell>
                  <TableCell>{val.Place}</TableCell>
                  <TableCell>{val.Dep}</TableCell>
                  <TableCell>{val.Contact}</TableCell>
                  <TableCell>{val.email}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      onClick={() => {
                        deleteHandler(val._id);
                      }}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ViewEmp;


