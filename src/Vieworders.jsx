import React from "react";
import "./css/viewOrder.css";
import { useLocation } from "react-router-dom";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

function Vieworders() {
  const location = useLocation();
    const navigateTo = useNavigate();

  return (
    <div>
      <h3>Order Details</h3>
      <div className="orderDetailsBox">
        <div className="orderDetails">
          <p>Order No:{location.state.reqNo}</p>
          <p>Vessel Name:{location.state.vesselName}</p>
          <p>Department:{location.state.department}</p>
          <p>Country:{location.state.country}</p>
          <p>port Name:{location.state.ports}</p>
          <p>Priority:{location.state.priorities}</p>
          <p>Remark:{location.state.buyerRemarks}</p>
        </div>
        <Button
          variant="contained"
          color="warning"
          sx={{
            mt: 2,
            ml:6,
            px: 2,
            py: 1,
            borderRadius: 2,
            textTransform: "none", // removes ALL CAPS
            fontWeight: 400,
          }}
          onClick={()=>{
            navigateTo('/my-orders')
          }}
        >
          View All Orders
        </Button>{" "}
      </div>
    </div>
  );
}

export default Vieworders;
