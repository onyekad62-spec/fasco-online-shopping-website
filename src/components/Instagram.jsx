import "./Instagram.css";

import insta1 from "../assets/insta1.png";
import insta2 from "../assets/insta2.png";
import insta3 from "../assets/insta3.png";
import insta4 from "../assets/insta4.png";
import insta5 from "../assets/insta5.png";
import insta6 from "../assets/insta6.png";
import insta7 from "../assets/insta7.png";

function Instagram() {
  return (
    <section className="instagram">
      <div className="container">

        <div className="instagram-title">
          <h2>Follow Us On Instagram</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore.
          </p>
        </div>

        <div className="instagram-gallery">
          <img src={insta1} alt="" />
          <img src={insta2} alt="" />
          <img src={insta3} alt="" />
          <img src={insta4} alt="" />
          <img src={insta5} alt="" />
          <img src={insta6} alt="" />
          <img src={insta7} alt="" />
        </div>

      </div>
    </section>
  );
}

export default Instagram;