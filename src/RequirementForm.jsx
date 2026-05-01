import React, { useState } from "react";
import "./css/requirementForm.css";

function RequirementForm() {
  const [type, settype] = useState("buy");

  function noReload(e){
    e.preventDefault();
    }

  return (
    <div>
      <div className="formcontainer">       
            <p className="heading">Tell us Your Requirements</p>
            <div className="toggle">           
            <button
                onClick={() => {
                settype("buy");
                }}
                className={type === "buy" ? "activeToggle" : ""}
            >
                I want to buy
            </button>

            <button
                onClick={() => {
                settype("sell");
                }}
                className={type === "sell" ? "activeToggle" : ""}
            >
                I want to sell
            </button>
            </div>

            {/* form content */}
            <div className="wrapper">
                <form className="FormSection">
                    <input type="text" placeholder="Requirement description" />

                    <input type="text" placeholder="Vessel Name" />
                    <input type="text" placeholder="Company Name" />

                    <input type="email" placeholder="Business Email Id" />
                    <input type="tel" placeholder="Phone Number +91" />

                    <label className="fileLabel">Upload File (PDF, max 15MB)</label>
                    <input type="file" className="file" />

                    <p>
                        Attach Purchase Request sheet, Drawing, Spare parts list, etc for
                        better sourcing
                    </p>

                    <textarea placeholder="Remarks"></textarea>

                    <p>
                        Please add Supply Port and Need Date details for better sourcing
                    </p>
                    <div className="btn">
                        <button type="submit" className="sendbtn" onClick={noReload}>
                          Send
                       </button>
                    </div>

                </form>
            </div>
      </div>
    </div>
  );
}

export default RequirementForm;
