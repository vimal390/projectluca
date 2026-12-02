import React from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick"; // install with: npm install react-slick slick-carousel
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import dog1 from "../assets/images/dogs3.jpg";
import dog2 from "../assets/images/dogs4.jpg";
import cat1 from "../assets/images/cats1.jpg";
import cat2 from "../assets/images/cats2.jpg";
import pets3 from "../assets/images/pets3.jpg";
import pets4 from "../assets/images/pets4.jpg";

import "../style/Home.css";

function EntryPage() {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="entry-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="overlay">
          <h1>Welcome to Pet Adoption</h1>
          <p>Find your forever friend today</p>
          <button onClick={() => navigate("/pets")}>View Pets</button>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-story-split">
        {/* Left Half: About Us */}
        <div className="half about-half">
          <div className="story-text">
            <h2>About Us</h2>
            <p>
              We are a passionate community dedicated<br />
              to connecting pets with loving families.<br />
              Our mission is to make adoption simple,<br />
              safe, and joyful. With guidance, health<br />
              support, and lifelong care, we ensure every<br />
              pet finds a home and every family gains a<br />
              loyal companion. Together, we build bonds<br />
              that inspire compassion and lasting happiness.<br />
            </p>
          </div>
          <div className="image">
            <img src={pets3} alt="Our Team" />
          </div>
        </div>

        {/* Right Half: Our Story */}
        <div className="half story-half">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              We are a passionate community dedicated<br />
              to connecting pets with loving families.<br />
              Our mission is to make adoption simple,<br />
              safe, and joyful. With guidance, health<br />
              support, and lifelong care, we ensure every<br />
              pet finds a home and every family gains a<br />
              loyal companion. Together, we build bonds<br />
              that inspire compassion and lasting happiness.<br />
            </p>
          </div>
          <div className="image">
            <img src={pets4} alt="Our Story" />
          </div>
        </div>
      </section>

      {/* Support Cards Section */}
      <section className="support">
        <h2>What We Provide</h2>
        <div className="card-container">
          <div className="card">
            <h3>Parental Advice</h3>
            <p>Guidance for new pet parents on care, nutrition, and bonding.</p>
          </div>
          <div className="card">
            <h3>Health Support</h3>
            <p>Access to vets and health tips to keep pets happy and safe.</p>
          </div>
          <div className="card">
            <h3>Pet Stations</h3>
            <p>Visit our centers to meet pets, attend workshops, and adopt.</p>
          </div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="carousel-section">
        <h2> Forever in our hearts ❤️</h2>
        <Slider {...settings}>
          <div><img src={dog1} alt="Dog" /></div>
          <div><img src={cat1} alt="Cat" /></div>
          <div><img src={dog2} alt="Dog" /></div>
          <div><img src={cat2} alt="Cat" /></div>
        </Slider>
      </section>

      {/* About Section */}
      <section className="abouts">
        <h2>Why Choose Us?</h2>
        <div className="features">
          <div className="card">🐾 Easy Registration</div>
          <div className="card">🐶 Browse Pets</div>
          <div className="card">❤️ Adopt with Care</div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>Happy Stories</h2>
        <div className="stories">
          <div className="storys">
            <p>"We adopted Bella and she’s the joy of our family!"</p>
            <span>- Priya, Thrissur</span>
          </div>
          <div className="storys">
            <p>"Max is the best companion I could ask for."</p>
            <span>- Rahul, Kochi</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default EntryPage;