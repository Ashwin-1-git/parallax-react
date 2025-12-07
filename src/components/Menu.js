import React from 'react';
import { Parallax } from 'react-parallax';
import Slider from 'react-slick';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './Menu.css';

const Menu = () => {
  const pizzas = [
    {
      id: 1,
      name: 'Margherita',
      description: 'Classic tomato sauce, mozzarella, and fresh basil',
      price: '$12.99',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 2,
      name: 'Pepperoni',
      description: 'Tomato sauce, mozzarella, and spicy pepperoni',
      price: '$14.99',
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 3,
      name: 'BBQ Chicken',
      description: 'BBQ sauce, grilled chicken, red onions, and cilantro',
      price: '$16.99',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 4,
      name: 'Hawaiian',
      description: 'Tomato sauce, mozzarella, ham, and pineapple',
      price: '$15.99',
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 5,
      name: 'Veggie Supreme',
      description: 'Tomato sauce, mozzarella, bell peppers, mushrooms, olives',
      price: '$13.99',
      image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 6,
      name: 'Meat Lovers',
      description: 'Tomato sauce, mozzarella, pepperoni, sausage, bacon, ham',
      price: '$17.99',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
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
    <section id="menu" className="menu-section">
      <Parallax
        bgImage="https://images.unsplash.com/photo-1506354666786-959d6d497f1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        strength={200}
        className="menu-parallax"
      >
        <div className="menu-overlay">
          <Container>
            <Row>
              <Col className="text-center mb-5">
                <h2 className="section-title">Our Menu</h2>
                <p className="section-subtitle">Delicious pizzas made with love</p>
              </Col>
            </Row>
            <Row>
              <Col>
                <Slider {...settings} className="menu-slider">
                  {pizzas.map((pizza) => (
                    <div key={pizza.id} className="px-3">
                      <Card className="menu-card">
                        <div className="card-image-wrapper">
                          <Card.Img 
                            variant="top" 
                            src={pizza.image} 
                            className="menu-card-image"
                          />
                          <div className="card-overlay">
                            <button className="order-button">Order Now</button>
                          </div>
                        </div>
                        <Card.Body>
                          <Card.Title className="pizza-name">{pizza.name}</Card.Title>
                          <Card.Text className="pizza-description">
                            {pizza.description}
                          </Card.Text>
                          <div className="pizza-price">{pizza.price}</div>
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

export default Menu;

