import brand1 from "../assets/brand (1).png";
import brand2 from "../assets/brand (2).png";
import brand3 from "../assets/brand (3).png";
import brand4 from "../assets/brand (4).png";
import brand6 from "../assets/brand (6).png";

function Brands() {
  return (
    <section className="container py-5">
      <div className="row justify-content-center align-items-center text-center g-4">

        <div className="col">
          <img src={brand1} alt="Chanel" className="img-fluid brand-logo" />
        </div>

        <div className="col">
          <img src={brand2} alt="Louis Vuitton" className="img-fluid brand-logo" />
        </div>

        <div className="col">
          <img src={brand3} alt="Prada" className="img-fluid brand-logo" />
        </div>

        <div className="col">
          <img src={brand4} alt="Calvin Klein" className="img-fluid brand-logo" />
        </div>

        <div className="col">
          <img src={brand6} alt="Denim" className="img-fluid brand-logo" />
        </div>

      </div>
    </section>
  );
}

export default Brands;