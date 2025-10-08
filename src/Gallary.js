
import img3 from './img3.jpg';
import image1 from './image1.jpg';
import img4 from './img4.avif';
import img5 from './img5.jpg';
import img6 from './img6.avif';
import img7 from './img7.jpg';
import img8 from './img8.jpg';
import img9 from './img9.webp';
import img10 from './img10.webp';
import img11 from './img11.jpg';
function Gallary(){
   return(
    <div style={{ padding: "20px", textAlign: "center", }}>
      <h1 style={{ color: "#080808ff" }}>TRAVEL SHOWCASE</h1>
    
    <div id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
     <div class="carousel-item active">
            <img style={{ height: '500px',width: '1350px'}} src = {img3}/>
     </div>
    
    <div class="carousel-item">
      <img style={{ height: '500px',width: '1350px'}} src = {image1}/>
      
    </div>
    <div class="carousel-item">
      <img style={{ height: '500px',width: '1350px'}} src = {img4}/>

    </div>
    <div class="carousel-item">
      <img style={{ height: '500px',width: '1350px'}} src = {img5}/>
      
    </div>
    <div class="carousel-item">
      <img style={{ height: '500px',width: '1350px'}} src = {img6}/>
    </div>
    <div class="carousel-item">
      <img style={{ height: '500px',width: '1350px'}} src = {img7}/>
    </div>
    <div class="carousel-item">
      <img style={{ height: '500px',width: '1350px'}} src = {img8}/>
    </div>
    <div class="carousel-item">
      <img style={{ height: '500px',width: '1350px'}} src = {img9}/>
    </div>
    <div class="carousel-item">
      <img style={{ height: '500px',width: '1350px'}} src = {img10}/>
    </div>
    <div class="carousel-item">
      <img style={{ height: '500px',width: '1350px'}} src = {img11}/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
</div>
   );
}
export default Gallary;
