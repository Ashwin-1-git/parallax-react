import React from 'react';
import { Parallax } from 'react-parallax';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <Parallax
        bgImage="https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
        strength={500}
        className="hero-parallax"
      >
        <div className="hero-overlay">
          <div className="floating-element floating-element-1">🍕</div>
          <div className="floating-element floating-element-2">🍕</div>
          <div className="floating-element floating-element-3">🍕</div>
          <Container>
            <Row className="align-items-center min-vh-100">
              <Col lg={8} className="mx-auto text-center">
                <div className="hero-content">
                  <h1 className="hero-title">
                    <span className="title-line-1">Welcome to</span>
                    <span className="title-line-2">Pizza Hut</span>
                  </h1>
                  <p className="hero-subtitle">
                    Taste the perfection in every bite. Fresh ingredients, 
                    authentic recipes, and the love for pizza in every slice.
                  </p>
                  <div className="hero-buttons">
                    <Button 
                      variant="warning" 
                      size="lg" 
                      className="hero-btn me-3"
                      href="#menu"
                    >
                      View Menu
                    </Button>
                    <Button 
                      variant="outline-light" 
                      size="lg" 
                      className="hero-btn"
                      href="#order"
                    >
                      Order Now
                    </Button>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </Parallax>
    </section>
  );
};

export default Hero;

