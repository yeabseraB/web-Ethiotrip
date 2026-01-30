import { Link } from "react-router-dom";
import Card from "../components/Card";
import Footer from "../components/Footer";

const destinations = [
  { image: "/images/lalibela.jpg", title: "Lalibela", description: "Historic rock-hewn churches and spiritual pilgrimage site." },
  { image: "/images/danakil.jpg", title: "Cape Town", description: "Beautiful landscapes, rich culture, and unforgettable experiences." },
  { image: "/images/semein.jpg", title: "Paris", description: "The city of love and lights, filled with art, history, and romance." },
  { image: "/images/bale.jpg", title: "Bale", description: "Modern luxury, desert adventures, and iconic skyscrapers." },
];

function Destination() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Explore Our Destinations</h1>
          <p>Find your dream destination and start your adventure today.</p>
          <Link to="/contact">
            <button className="btn">Book a Trip</button>
          </Link>
        </div>
      </section>

      <section className="card-section">
        <h2 className="card-title">Our Destinations</h2>
        <div className="card-container">
          {destinations.map((dest) => (
            <Card key={dest.title} image={dest.image} title={dest.title} description={dest.description} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Destination;
