import { useState } from "react";
import Footer from "../components/Footer";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Booking submitted successfully!");
  };

  return (
    <>
      <section className="contact-section">
        <h2>Book Your Trip</h2>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input id="name" type="text" value={form.name} onChange={handleChange} required />

          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={form.email} onChange={handleChange} required />

          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" value={form.phone} onChange={handleChange} />

          <label htmlFor="destination">Destination</label>
          <select id="destination" value={form.destination} onChange={handleChange}>
            <option>Select Destination</option>
            <option>Paris</option>
            <option>Dubai</option>
            <option>Bali</option>
            <option>Cape Town</option>
          </select>

          <label htmlFor="date">Travel Date</label>
          <input id="date" type="date" value={form.date} onChange={handleChange} />

          <label htmlFor="message">Message</label>
          <textarea id="message" rows="4" value={form.message} onChange={handleChange}></textarea>

          <button type="submit" className="btn-submit">Submit Booking</button>
        </form>
      </section>

      <Footer />
    </>
  );
}

export default Contact;
