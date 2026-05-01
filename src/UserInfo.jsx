import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Fade from "@mui/material/Fade";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

export default function FadeMenu() {
  const isAuthorizedUser = Cookies.get("isVerified");
  const isLoggedIn = isAuthorizedUser === "login sucessfull";

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const navigateTo = useNavigate();

  const handleClick = (event) => {
    if (!isLoggedIn) {
      navigateTo("/login-page"); // redirect if not logged in
      return;
    }
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  function handleOrder() {
    navigateTo("/my-orders");
  }

  // ❌ hide entire dashboard if not logged in
  if (!isLoggedIn) return null;

  return (
    <div>
      <Button
        id="fade-button"
        onClick={handleClick}
        sx={{ textTransform: "capitalize" }}
      >
        Dashboard
      </Button>

      <Menu
        id="fade-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slots={{ transition: Fade }}
      >
        <MenuItem onClick={handleClose}>Profile</MenuItem>
        <MenuItem onClick={handleClose}>My account</MenuItem>
        <MenuItem onClick={handleOrder}>My orders</MenuItem>
        <MenuItem
          onClick={() => {
            Cookies.remove("isVerified");
            window.location.href = "/";
          }}
        >
          Logout
        </MenuItem>
      </Menu>
    </div>
  );
}