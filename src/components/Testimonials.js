import React from 'react';
import { Parallax } from 'react-parallax';
import Slider from 'react-slick';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'John Smith',
      rating: 5,
      comment: 'Best pizza I\'ve ever had! The crust is perfect and the toppings are fresh. Highly recommend!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      rating: 5,
      comment: 'Amazing service and even better pizza! The delivery was fast and the pizza was still hot.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 3,
      name: 'Mike Davis',
      rating: 5,
      comment: 'The Pepperoni pizza is incredible! Perfect balance of flavors. Will definitely order again.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 4,
      name: 'Emily Brown',
      rating: 5,
      comment: 'Great quality ingredients and authentic taste. This is my go-to pizza place now!',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 5,
      name: 'David Wilson',
      rating: 5,
      comment: 'Outstanding pizza! The BBQ Chicken is my favorite. Always fresh and delicious.',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 6,
      name: 'Lisa Anderson',
      rating: 5,
      comment: 'Perfect for family dinners! Kids love it and so do we. Great value for money.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    fade: false,
    cssEase: 'ease-in-out',
    responsive: [
      {
        breakpoint: 1024,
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
    <section id="testimonials" className="testimonials-section">
      <Parallax
        bgImage="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        strength={400}
        className="testimonials-parallax"
      >
        <div className="testimonials-overlay">
          <Container>
            <Row>
              <Col className="text-center mb-5">
                <h2 className="section-title-white">What Our Customers Say</h2>
                <p className="section-subtitle-white">Real reviews from real pizza lovers</p>
              </Col>
            </Row>
            <Row>
              <Col>
                <Slider {...settings} className="testimonials-slider">
                  {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="px-3">
                      <Card className="testimonial-card">
                        <Card.Body>
                          <div className="testimonial-header">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.name}
                              className="testimonial-image"
                            />
                            <div className="testimonial-info">
                              <h5 className="testimonial-name">{testimonial.name}</h5>
                              <div className="testimonial-rating">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                  <span key={i} className="star">⭐</span>
                                ))}
                              </div>
                            </div>
                          </div>
                          <Card.Text className="testimonial-comment">
                            "{testimonial.comment}"
                          </Card.Text>
                        </Card.Body>
                      </Card>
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

export default Testimonials;

