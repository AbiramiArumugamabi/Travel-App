import React from "react";
import video3 from "./video3.mp4";

function About() {
  return (
    <div
      style={{
        position: "relative",
        height: "500px", 
        width: "1350px",
        margin: "0 auto",
        overflow: "hidden",
        borderRadius: "10px",
      }}
    >
      
      <video
        src={video3}
        autoPlay
        loop
        muted
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -1,
        }}
      />

      
      <div
        style={{
          position: "relative",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color:"solid black",
          textAlign: "center",
          backgroundColor: "rgba(168, 165, 165, 0.4)",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "90%",
        }}
      >
        <h2 style={{ fontSize: "42px", marginBottom: "30px", color:"black"}}>About Us</h2>
        <p style={{ fontSize: "20px", lineHeight: "1.6", color:"black" }}>
          Welcome to <strong>WAY TO JOY</strong>,  we make every trip simple and memorable. 🌍
        We plan, organize, and guide your journey with care.
        From adventure trips to peaceful getaways, we cover it all.
        Our team ensures stress-free travel from start to finish.
        Discover new places, cultures, and unforgettable moments.
        We believe travel is not just a trip, but a story to tell.
        Our Motto: "Explore more, worry less." <br />
          <br />
          Our motto is <em>"Explore more, worry less."</em>
        </p>
      </div>
    </div>
  );
}

export default About;
