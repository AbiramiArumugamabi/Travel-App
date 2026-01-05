import React from "react";
import video3 from "./video3.mp4";

function About() {
  return (
    <div
      style={{
        position: "relative",
        height: "100vh",
        width: "100%",
        overflow: "hidden",
      }}
    >
    
      <video
        src={video3}
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "90%",
          objectFit: "cover",
          zIndex: 0,
        }}
      />

      
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: "rgba(255, 255, 255, 0.25)",
          padding: "40px 30px",         
          borderRadius: "12px",
          width: "90%",              
          maxWidth: "1500px",            
          textAlign: "center",
          zIndex: 1,
          backdropFilter: "blur(6px)",  
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>About Us</h2>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.7",
            color: "#000",
          }}
        >
          Welcome to <strong>WAY TO JOY</strong> — We make every trip simple and memorable 🌍
<br /><br />
We plan, organize, and guide your journey with care, ensuring every detail is handled smoothly from start to finish.
<br />
From thrilling adventure trips to peaceful and relaxing getaways, we design experiences that suit every travel style.
<br />
Our dedicated team focuses on comfort, safety, and seamless travel, so you can enjoy every moment without stress.
<br />
We believe travel is not just about destinations, but about the memories you create along the way.
<br />
Discover new places, explore diverse cultures, meet amazing people, and create unforgettable moments that stay with you forever.
<br />
With <strong>WAY TO JOY</strong>, your journey becomes more than a trip — it becomes a beautiful story worth remembering.

        </p>
      </div>
    </div>
  );
}

export default About;
