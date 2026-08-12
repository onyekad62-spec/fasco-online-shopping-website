import "./Footer.css";

function Footer() {
  return (
    <footer className="fasco-footer">
  <div className="container">

    <div className="footer-top">

      <h2 className="footer-logo">
        FASCO
      </h2>

      <nav className="footer-nav">
        <a href="#">Support Center</a>
        <a href="#">Invoicing</a>
        <a href="#">Contract</a>
        <a href="#">Careers</a>
        <a href="#">Blog</a>
        <a href="#">FAQ</a>
      </nav>

    </div>

    <div className="footer-bottom">
      <p>
        Copyright © 2024 FASCO. All Rights Reserved.
      </p>
    </div>

  </div>
</footer>
  );
}

export default Footer;