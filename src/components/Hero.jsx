import "./Hero.css";

import leftImage from "../assets/leftimage.png";
import rightImage from "../assets/rightimage.png";
import topImages from "../assets/topimages.png";
import bottomImage from "../assets/bottomimage.png";
import iconImage from "../assets/icon.png";

function Hero() {
  return (
<div className="container py-5">
  <div className="row align-items-center justify-content-center">

    
    <div className="col-md-3">
      <div className="bg-light text-center p-3 rounded hero-card">
        <img
          src={leftImage}
          className="img-fluid hero-img"
          alt=""
        />
      </div>
    </div>

    
    <div className="col-md-4 text-center">

      <img
        src={topImages}
        className="img-fluid mb-4"
        style={{width:"300px"}}
        alt=""
      />

      <h1 className="fw-bold display-4 m-0">
        ULTIMATE
      </h1>

      <h1
        className="display-2 fw-bold text-light"
        style={{
          WebkitTextStroke:"1px #ddd"
        }}
      >
        SALE
      </h1>

      <p className="text-muted">
        NEW COLLECTION
      </p>

      <button className="btn btn-dark px-5">
        SHOP NOW
      </button>

      <div className="mt-3">
        <img
          src={bottomImage}
          className="img-fluid"
          style={{width:"300px"}}
          alt=""
        />
      </div>

    </div>

    <div className="col-md-3 position-relative">

      <div className="bg-light text-center p-3 rounded hero-card">
        <img
          src={rightImage}
          className="img-fluid hero-img"
          alt=""
        />
      </div>

      <button
        className="btn btn-dark rounded-circle position-absolute"
        style={{
          bottom:"30px",
          right:"-60px",
          width:"42px",
          height:"42px"
        }}
      >
        🛒
      </button>

      <button
        className="btn btn-light rounded-circle position-absolute shadow"
        style={{
          bottom:"30px",
          right:"-130px",
          width:"42px",
          height:"42px"
        }}
      >
        ↗
      </button>

    </div>

  </div>

</div>
  );
}

export default Hero;