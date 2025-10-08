import React from "react";

function Footer() {
  return (
     <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ padding:"10px", color: "#070505ff" }}>CONNECT WITH US</h1>
   
    <footer style={{ background: "#f8f8f8", padding: "40px 0", textAlign: "center" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          maxWidth: "1200px",
          margin: "auto",
          textAlign: "left",
        }}
      >
        <div>
          <h3>Our Locations</h3>
          <p>Mylapore</p>
          <p>Velachery</p>
          <p>T.Nager</p>
          <p>Anna Nager</p>
          <p>Teynapet</p>
        </div>

        
        <div>
          <h3>Contact Info</h3>
          <p>91 9940612946</p>
          <p>91 6789543062</p>
          <p>WAY TO JOY.com</p>
          <p>Mylapore, Chennai</p>
        </div>

      
        <div>
          <h3>Follow Us</h3>
          <p><a href="#">Facebook</a></p>
          <p><a href="#">Twitter</a></p>
          <p><a href="#">Instagram</a></p>
          <p><a href="#">LinkedIn</a></p>
          <p><a href="#">YouTube</a></p>
        </div>
      </div>

    
      <div style={{ marginTop: "20px", background: "#222", color: "#fff", padding: "10px" }}>
        <p>Copyright © 2025 | All Rights Reserved</p>
      </div>
    
    </footer>
    </div>
  );
}

export default Footer;