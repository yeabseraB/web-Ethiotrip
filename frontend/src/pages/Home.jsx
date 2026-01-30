import { Link } from "react-router-dom";
import Card from "../components/Card";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Explore the World</h1>
          <p>Your journey starts here</p>
          <Link to="/destination">
            <button className="btn">View Destinations</button>
          </Link>
        </div>
      </section>

      <section className="about-section">
        <h2>Why Travel With Us?</h2>
        <p>We provide the best travel experiences with trusted guides, comfortable accommodations, and 24/7 support. Your adventure is our priority.</p>
      </section>

      <section className="card-section">
        <h2 className="card-title">Popular Destinations</h2>
        <div className="card-container">
          <Card image="/images/lalibela.jpg" title="Lalibela" description="Historic rock-hewn churches and spiritual pilgrimage site." />
          <Card image="/images/danakil.jpg" title="Danakil" description="Unique desert landscapes and geological wonders." />
          <Card image="/images/bali.jpg" title="Bali" description="Tropical paradise with stunning beaches, temples, and culture." />
        </div>
      </section>

      <section className="testimonial-section">
        <h2 className="testimonial-title">What Our Clients Say</h2>
        <div className="testimonial-card">
          <img src="/images/client1.jpg" alt="Client 1" className="testimonial-img" />
          <div className="testimonial-content">
            <p>"Amazing service! Everything was smooth and perfect."</p>
          </div>
        </div>
        <div className="testimonial-card">
          <img src="/images/client2.jpg" alt="Client 2" className="testimonial-img" />
          <div className="testimonial-content">
            <p>"The guides were knowledgeable and very friendly."</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
