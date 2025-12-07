import React from 'react';
import { Parallax } from 'react-parallax';
import Slider from 'react-slick';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './Featured.css';

const Featured = () => {
  const featuredItems = [
    {
      id: 1,
      name: 'Supreme Special',
      description: 'Our most popular pizza with all the best toppings',
      price: '$19.99',
      discount: '20% OFF',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      badge: 'BESTSELLER'
    },
    {
      id: 2,
      name: 'Cheese Lovers',
      description: 'Triple cheese blend with extra mozzarella',
      price: '$16.99',
      discount: '15% OFF',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      badge: 'NEW'
    },
    {
      id: 3,
      name: 'Spicy Delight',
      description: 'Hot peppers, jalapeños, and spicy sausage',
      price: '$18.99',
      discount: '25% OFF',
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      badge: 'HOT'
    },
    {
      id: 4,
      name: 'Gourmet Collection',
      description: 'Premium ingredients with truffle oil',
      price: '$24.99',
      discount: '10% OFF',
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      badge: 'PREMIUM'
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    fade: false,
    cssEase: 'ease-in-out',
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <section id="featured" className="featured-section">
      <Parallax
        bgImage="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        strength={350}
        className="featured-parallax"
      >
        <div className="featured-overlay">
          <div className="floating-pizza">🍕</div>
          <div className="floating-pizza floating-pizza-2">🍕</div>
          <Container>
            <Row>
              <Col className="text-center mb-5">
                <h2 className="section-title-white">Featured Specials</h2>
                <p className="section-subtitle-white">Limited time offers - Don't miss out!</p>
              </Col>
            </Row>
            <Row>
              <Col>
                <Slider {...settings} className="featured-slider">
                  {featuredItems.map((item) => (
                    <div key={item.id} className="px-3">
                      <Card className="featured-card">
                        <div className="featured-badge">{item.badge}</div>
                        <div className="featured-discount">{item.discount}</div>
                        <div className="card-image-wrapper-featured">
                          <Card.Img 
                            variant="top" 
                            src={item.image} 
                            className="featured-card-image"
                          />
                          <div className="card-overlay-featured">
                            <Button variant="warning" size="lg" className="featured-order-btn">
                              Order Now
                            </Button>
                          </div>
                        </div>
                        <Card.Body>
                          <Card.Title className="featured-name">{item.name}</Card.Title>
                          <Card.Text className="featured-description">
                            {item.description}
                          </Card.Text>
                          <div className="featured-price-wrapper">
                            <span className="featured-price">{item.price}</span>
                            <span className="featured-old-price">$24.99</span>
                          </div>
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

export default Featured;

