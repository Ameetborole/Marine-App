import "./css/requistion.css";
import { useState } from "react";
import axios from "axios";
import  TextField  from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

function Requistion() {
  const [purchaseReq, setPurchaseReq] = useState({
    reqNo: "",
    vesselName: "",
    department: "",
    country: "",
    ports: "",
    priorities: "",
    buyerRemarks: "",
  });

  console.log(purchaseReq);

  function handleChange(e) {
    const { name, value } = e.target;
    setPurchaseReq((prev) => ({ ...prev, [name]: value }));
  }

  //function to add Requisition/Order req to mongo-Db
  function orderNow(e) {
    e.preventDefault();
    axios
      .post("http://localhost:9000/createReq",purchaseReq)
      .then((ack) => {
        alert(ack.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  return (
    <div className="ReqWrapper">
      <div className="HeaderSec1">
        <p className="pageTitle">Create Requisition</p>
        <img
          src="https://www.freeiconspng.com/uploads/anchor-icon-29.jpg"
          alt="anchor"
          width={30}
        />
      </div>

      <form>
        <div className="grid">
          <div className="formGroup">
            <label>Request Number</label>
            <input
              type="text"
              name="reqNo"
              className="input"
              placeholder="Enter request number"
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label>Vessel Name</label>
            <input
              type="text"
              name="vesselName"
              className="input"
              placeholder="Enter vessel name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label>Department</label>
            <select
              name="department"
              className="input"
              onChange={handleChange}
              required
            >
              <option>Engine</option>
              <option>Deck</option>
              <option>Galley</option>
            </select>
          </div>

          <div className="formGroup">
            <label>Delivery Date</label>
            <input
              type="date"
              name="date"
              className="input"
              onChange={handleChange}
              required
            />
          </div>

          <div className="formGroup">
            <label>Country</label>
            <select
              name="country"
              className="input"
              onChange={handleChange}
              required
            >
              <option>India</option>
              <option>Denmark</option>
              <option>Australia</option>
            </select>
          </div>

          <div className="formGroup">
            <label>Port</label>
            <select
              name="ports"
              className="input"
              onChange={handleChange}
              required
            >
              <option>Nhava Sheva</option>
              <option>Port of Aarhus</option>
              <option>Port of Melbourne</option>
            </select>
          </div>

          <div className="formGroup">
            <label>Priority</label>
            <select
              name="priorities"
              className="input"
              onChange={handleChange}
              required
            >
              <option>Immediate</option>
              <option>High</option>
              <option>Critical</option>
              <option>Low</option>
            </select>
          </div>

          <div className="formGroup fullWidth">
            <label>Remarks</label>
            <textarea
              name="buyerRemarks"
              className="input textarea"
              placeholder="Enter remarks..."
              onChange={handleChange}
              required
            />
          </div>


          <button className="order" onClick={orderNow}>
            Order
          </button>
        </div>
      </form>
    </div>
  );
}

export default Requistion;
