import React from 'react';
import { Parallax } from 'react-parallax';
import Slider from 'react-slick';
import { Container, Row, Col } from 'react-bootstrap';
import './Gallery.css';

const Gallery = () => {
  const galleryImages = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Fresh Ingredients'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Wood Fired Oven'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Perfect Crust'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Chef Special'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Family Size'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Hot & Fresh'
    },
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Restaurant View'
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      title: 'Gourmet Selection'
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <section id="gallery" className="gallery-section">
      <Parallax
        bgImage="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        strength={300}
        className="gallery-parallax"
      >
        <div className="gallery-overlay">
          <Container>
            <Row>
              <Col className="text-center mb-5">
                <h2 className="section-title">Our Gallery</h2>
                <p className="section-subtitle">A glimpse into our kitchen and delicious creations</p>
              </Col>
            </Row>
            <Row>
              <Col>
                <Slider {...settings} className="gallery-slider">
                  {galleryImages.map((item) => (
                    <div key={item.id} className="px-2">
                      <div className="gallery-item">
                        <div className="gallery-image-wrapper">
                          <img 
                            src={item.image} 
                            alt={item.title}
                            className="gallery-image"
                          />
                          <div className="gallery-overlay-item">
                            <h5 className="gallery-title">{item.title}</h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>
              </Col>
            </Row>
          </Container>
        </div>
      </Parallax>
    </section>
  );
};

export default Gallery;

