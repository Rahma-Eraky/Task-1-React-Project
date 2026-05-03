import React from "react";
import Slider from "react-slick";
import { Button } from "react-bootstrap";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Products from "../../data/Products";
import "./HeroSection.css";

function HeroSection() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="hero-wrapper">
      <Slider {...settings}>
        {Products.map((product) => (
          <div key={product.id} className="hero-slide">
            <div className="hero-content">
              <div className="hero-text">
                <h2>{product.title}</h2>
                <p>{product.description}</p>
                <Button className="hero-btn">Visit our Collections</Button>
              </div>
              <div className="hero-images">
                <img src={product.image1} className="img1" />
                <img src={product.image2} className="img2" />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default HeroSection;
