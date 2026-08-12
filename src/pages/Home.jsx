import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Brands from "../components/Brands";
import Deals from "../components/Deals";
import NewArrivals from "../components/NewArrivals";
import Instagram from "../components/Instagram";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Brands />
      <Deals />
      <NewArrivals />
      <Instagram />
      <Testimonials />
      <Newsletter />
      <div className="section-divider"></div>
      <Footer />

    </>

    
      
  );
}

export default Home;