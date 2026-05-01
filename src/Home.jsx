import React from 'react';
import "./css/home.css";
import RequirementForm from './RequirementForm';
import { useNavigate } from 'react-router-dom';

function Home() {
  const homesecCard=[
    {image:"https://d26yjdkrvzi0es.cloudfront.net/highlight/highlight-seller.svg",count:"1921",label:"Sellers"},
    {image:"https://d26yjdkrvzi0es.cloudfront.net/highlight/highlight-Marine+Products.svg",count:"3+",label:"Marine Products"},
    {image:"https://d26yjdkrvzi0es.cloudfront.net/highlight/highlight-Customers.svg",count:"238",label:"Customers"},
    {image:"https://d26yjdkrvzi0es.cloudfront.net/highlight/highlight-Enquiries.svg",count:"4043",label:"Enquiries"}

  ];
  const navigateTo=useNavigate();
  return (
    <div>
      <div className="homesec1">
        <div className="heroContent">
          <h1>Your One-Stop Solution</h1>
          <h2>For All Marine Services</h2>
          <button className="ctaBtn" onClick={()=>{
            navigateTo("/requistion")
          }}>Create a Requisition</button>
        </div>
      </div>
      
      <div className="ourhighlight">
        <p>Our Highlight</p>
      </div>
      <div className="homesec2">
        {
          homesecCard.map((ele)=>{
            return <div className="cards">
              <img src={ele.image} alt="logo icon" />
              <p>{ele.count}</p>
              <p>{ele.label}</p>
            </div>
          })
        }
      </div>
      <div className="homesec3">
        {/* <h1>What are u looking for?</h1> */}
        <div className="formsec1">
          {/* <p>connect instantly with <span className="spanHighlighting">Buyers & Sellers</span></p> */}
        </div>
        <div className="formsec2">
          <RequirementForm/>
        </div>
      </div>

    </div>
  );
}

export default Home;