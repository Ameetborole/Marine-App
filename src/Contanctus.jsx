import React from "react";
import "./css/contanctus.css"
function Contanctus() {
    const contanctcard=[
        {image:"https://cdn-icons-png.freepik.com/256/11731/11731750.png?semt=ais_white_label",contanctAdd:"Call us now",contanctLocation:"+91-8888888888"},
        {image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDV-6Oji13RF1SIO3MLEQa3-8x77r7T-rDSw&s",contanctAdd:"Contact us on email",contanctLocation:"marinehelp@gmail.com"},
        {image:"https://www.iconpacks.net/icons/2/free-location-icon-2955-thumb.png",contanctAdd:"Address",contanctLocation:"1kim seng #21-11/12 block road city of singapore(237889)"}
    ];
  return (
    <div className="mainWrapper">
      <div className="textcontainer">
        <p className="contanctus">CONTANCT US</p>
        <p className="slogan">YOUR <span className='partner'>TRUSTED PARTNER</span></p>
        <p className="text2">for Marine Stores,Spares & Services</p>
        <p className="description">
          Marine E-Mart is a marketplace application facilitating seamless
          transactions between buyers and sellers in the marine procurement
          industry, offering a user-friendly platform for sourcing products,
          negotiating deals, and managing orders efficiently.
        </p>
      </div>
      <div className="contanctElements">
        {
            contanctcard.map((ele)=>{
                return <div className="contanctinfo">
                    <img src={ele.image} alt="icons" width={70}/>
                    <p>{ele.contanctAdd}</p>
                    <p>{ele.contanctLocation}</p>
                </div>
            })
        }
      </div>
    </div>
  );
}

export default Contanctus;
