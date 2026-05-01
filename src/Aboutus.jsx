import React from "react";
import "./css/aboutus.css";
function Aboutus() {

  const featurecards=[
    {image:"https://cdn-icons-png.flaticon.com/512/8070/8070513.png",title:"Real-time Chart Support",content:"Vector growing graph icon on white stock illustration"},
    {image:"https://cdn-icons-png.flaticon.com/512/6385/6385037.png",title:"AI-Powered Recommedations",content:"Vector growing graph icon on white stock illustration"},
    {image:"https://cdn-icons-png.freepik.com/512/7441/7441950.png",title:"Integrated Analysis Dashboard",content:"Vector growing graph icon on white stock illustration"},
    {image:"https://cdn-icons-png.flaticon.com/512/2433/2433545.png",title:"Advanced Security Protocols",content:"Vector growing graph icon on white stock illustration"}

  ]
  return (
    <div>
      <div className="aboutwrapper">
        <div className="textcontainer">
          <h3>Our Vision</h3>
          <p>
            We aim to revolutionize marine operations by providing a smart and 
            efficient platform for vessel tracking and management. Our solution 
            is designed to simplify complex maritime processes through modern 
            technology and intuitive user experience.
            
            By leveraging full-stack development and scalable architecture, 
            we enable users to monitor vessels, manage data, and improve 
            operational visibility. Our goal is to bring reliability, 
            transparency, and innovation to the maritime ecosystem.
          </p>       
        </div>
        <div className="imgcontainer">
          <img src="https://shorturl.at/UfClh" alt="ship-Image"/>
        </div>
      
      </div>
      <div className="aboutwrapper">
        <div className="imgcontainer">
          <img src="https://media.istockphoto.com/id/1339057752/photo/a-large-container-cargo-ship-in-motion.jpg?s=612x612&w=0&k=20&c=l39VgVcB6NSmMjwAgS3nmZoZ-PEjEbGEnMFQEqHOOCg=" alt="ship-Image" />
        </div>
        <div className="textcontainer">
          <h3>What we offer</h3>
          <p>
           
            We provide a comprehensive platform for managing and tracking marine vessels. 
            Our system enables users to store vessel data, monitor operational status, 
            and access insights through an intuitive dashboard. Designed with scalability 
            in mind, our platform can be extended to include real-time tracking, analytics, 
            and advanced reporting features.   
                   
          </p>       
        </div>            
      </div>
      <div className="features">
        <p className="featureTitle">Features</p>
        <div className="featureBoxes">
          {
            featurecards.map((feature)=>{
              return <div className="card">
                <img src={feature.image} alt="icons" width={70}/>
                <p>{feature.title}</p>
                <p>{feature.content}</p>
              </div>
              
            })
          }
        </div>
      </div>
    </div>
  );
}
export default Aboutus;
