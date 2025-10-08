import island from './beach.jpeg';
import Mountains from './mountain.jpeg';
import Historical from './h and h.jpeg';
import Modern from './city.jpeg';
import Nature from './wildlife.jpeg';
import lakes from './lakes.jpeg';
import temple from './temple.jpeg';
import theme from './theme.jpeg';
import sand from './sand.webp';
import adventure1 from './adventure1.jpeg';
import './Destination.css';
function Destination(){ 
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ padding:"10px", color: "#070505ff" }}>DESTINATIONS</h1>
    
    <div style={{display: "flex", gap: "40px", justifyContent: "center", flexWrap: "wrap" }}>
    <div className="card" style={{ width: "14rem" }}>
      <img src={island} className="card-img-top hover-img" alt="island"/>
      <div className="card-body">
        <h5 className="card-title">BEACHES AND ISLANDS</h5>
       </div>
    </div>
    <div className="card" style={{ width: "14rem" }}>
      <img src={Mountains} className="card-img-top hover-img" alt="mountain"/>
      <div className="card-body">
        <h5 className="card-title">MOUNTAINS & HILL STATIONS</h5>
    </div>
    </div>
    <div className="card" style={{ width: "14rem" }}>
      <img src={Historical} className="card-img-top hover-img" alt="History"/>
      <div className="card-body">
        <h5 className="card-title">HISTORICAL & HERITAGE SITES</h5>
    </div>
    </div>
    <div className="card" style={{ width: "14rem" }}>
      <img src={Modern} className="card-img-top hover-img" alt="Modern" />
      <div className="card-body">
        <h5 className="card-title">MODERN CITIES & SKYLINES</h5>
     </div>
    </div>
    <div className="card" style={{ width: "14rem" }}>
      <img src={Nature} className="card-img-top hover-img" alt="Nature" />
      <div className="card-body">
        <h5 className="card-title">NATURE & WLIDLIFE</h5>
      </div>
    </div>

    
    <div className="card" style={{ width: "14rem" }}>
      <img src={lakes} className="card-img-top hover-img" alt="lakes"/>
      <div className="card-body">
        <h5 className="card-title">LAKES & RIVERS</h5>
      </div>
    </div>
     <div className="card" style={{ width: "14rem" }}>
      <img src={temple} className="card-img-top hover-img" alt="temple"/>
      <div className="card-body">
        <h5 className="card-title">PILGRIMAGE & SPIRITUAL SITES</h5>
      </div>
    </div>
     <div className="card" style={{ width: "14rem" }}>
      <img src={theme} className="card-img-top hover-img" alt="theme"/>
      <div className="card-body">
        <h5 className="card-title">THEME PARKS & ENTERTAINMENTS</h5>
      </div>
    </div>
    <div className="card" style={{ width: "14rem" }}>
      <img src={sand} className="card-img-top hover-img" alt="sand"/>
      <div className="card-body">
        <h5 className="card-title">DESERTS & SAND DUNES</h5>
      </div>
    </div>
    <div className="card" style={{ width: "14rem" }}>
      <img src={adventure1} className="card-img-top hover-img" alt="adventure1"/>
      <div className="card-body">
        <h5 className="card-title">ADVENTURES & TREKKING</h5>
      </div>
    </div>
 
    
    </div>
    </div>
  );
}

export default Destination;