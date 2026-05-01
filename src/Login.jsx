import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigateTo = useNavigate();

  const [loginData, SetLoginData] = useState({
    email: "",
    pin: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    SetLoginData((prev) => ({ ...prev, [name]: value }));
  }

  function handlelogin() {
    console.log("SENDING:", loginData); // ✅ debug

    if(loginData.email === "" || loginData.pin === ""){
      alert("please fill details first")
      return;
    }

    axios
      .post("http://localhost:9000/login", loginData)
      .then((res) => {
        console.log("RESPONSE:", res.data); // ✅ now you WILL see this

        if (res.data.loginFlag === "Authorized") {
          // store login flag
          Cookies.set("isVerified", "login sucessfull");

          // optional: see user data
          console.log("USER DATA:", res.data.user);

          // delay navigation so console logs are visible
          setTimeout(() => {
            navigateTo("/");
          }, 500);
        } else {
          alert("Invalid credentials");
        }
      })
      .catch(() => {
        alert("Server error please try again.");
      });
  }

  const styles = {
    display: "flex",
    boxShadow: "0px 0px 3px 3px #f1f1f1",
    borderRadius: "10px",
    padding: "20px",
    width: "400px",
    height: "400px",
    margin: "100px auto",
  };

  return (
    <div>
      <Box sx={styles}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            margin: "0 auto",
            padding: "10px",
          }}
        >
          <h1>Login</h1>

          <TextField
            label="Email"
            name="email"
            fullWidth
            onChange={handleChange}
            sx={{ width: "250px", marginTop: "5px" }}
          />

          <TextField
            label="PIN"
            type="password"
            name="pin"
            fullWidth
            onChange={handleChange}
            sx={{ width: "250px" }}
          />

          <Button
            variant="contained"
            onClick={handlelogin}
            sx={{ textTransform: "capitalize" }}
          >
            Login
          </Button>
        </Box>
      </Box>
    </div>
  );
}

export default Login;
