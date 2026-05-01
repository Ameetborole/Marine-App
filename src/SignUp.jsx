import React, { useState } from "react";
import { TextField, Box } from "@mui/material";
import Button from "@mui/material/Button";
import "./css/signup.css";
import axios from "axios";

function SignUp() {
  const [signupData, setSignupData] = useState({
    firstname: "",
    lastName: "",
    pin: "",
    confirmpin: "",
    email: "",
    gender: "",
  });

  function handleChange(e) {
    e.preventDefault();
    const { name, value } = e.target;

    setSignupData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function signingUp() {
    // Check empty fields
    if (
      signupData.firstname === "" ||
      signupData.lastName === "" ||
      signupData.pin === "" ||
      signupData.confirmpin === "" ||
      signupData.email === "" ||
      signupData.gender === ""
    ) {
      alert("Fill all inputs to sign up");
      return;
    }

    // Check PIN match
    if (signupData.pin !== signupData.confirmpin) {
      alert("PIN and Confirm PIN do not match");
      return;
    }

    // API call
    axios
      .post("http://localhost:9000/signUpData", signupData)
      .then((res) => {
        alert(res.data);
      });
      
    setSignupData({
        firstname: "",
        lastName: "",
        pin: "",
        confirmpin: "",
        email: "",
        gender: "",
    })  
  }

  return (
    <div className="signupContainer">
      <div className="signupSection">
        <Box
          className="signupForm"
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <h2>Sign Up</h2>

          <TextField
            label="First Name"
            name="firstname"
            value={signupData.firstname}
            fullWidth
            onChange={handleChange}
          />

          <TextField
            label="Last Name"
            name="lastName"
            value={signupData.lastName}
            fullWidth
            onChange={handleChange}
          />

          <TextField
            label="Set PIN"
            type="password"
            name="pin"
            value={signupData.pin}
            fullWidth
            onChange={handleChange}
          />

          <TextField
            label="Confirm PIN"
            type="password"
            name="confirmpin"
            value={signupData.confirmpin}
            fullWidth
            onChange={handleChange}
          />

          <TextField
            label="Email"
            type="email"
            name="email"
            value={signupData.email}
            fullWidth
            onChange={handleChange}
          />

          <select
            name="gender"
            value={signupData.gender}
            onChange={handleChange}
            style={{
              padding: "10px",
              borderRadius: "5px",
              fontSize: "14px",
            }}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <Button variant="contained" onClick={signingUp}>
            Register
          </Button>
        </Box>

        <div className="signupImg"></div>
      </div>
    </div>
  );
}

export default SignUp;