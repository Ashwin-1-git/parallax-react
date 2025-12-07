import React from 'react';
import { Parallax } from 'react-parallax';
import { Container, Row, Col } from 'react-bootstrap';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <Parallax
        bgImage="https://images.unsplash.com/photo-1556912172-45b7abe8b7c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        strength={300}
        className="about-parallax"
      >
        <div className="about-overlay">
          <Container>
            <Row className="align-items-center">
              <Col lg={6} className="mb-4 mb-lg-0">
                <div className="about-content">
                  <h2 className="about-title">About Pizza Hut</h2>
                  <p className="about-text">
                    Since 1958, Pizza Hut has been serving delicious pizzas made with 
                    the finest ingredients and time-tested recipes. Our commitment to 
                    quality and flavor has made us a beloved choice for pizza lovers 
                    around the world.
                  </p>
                  <p className="about-text">
                    We use only the freshest ingredients, hand-tossed dough, and 
                    authentic Italian recipes passed down through generations. Every 
                    pizza is crafted with care and passion, ensuring that every bite 
                    is a perfect blend of flavors.
                  </p>
                  <div className="about-features">
                    <div className="feature-item">
                      <span className="feature-icon">🍕</span>
                      <span className="feature-text">Fresh Ingredients</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon">👨‍🍳</span>
                      <span className="feature-text">Expert Chefs</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon">⚡</span>
                      <span className="feature-text">Fast Delivery</span>
                    </div>
                  </div>
                </div>
              </Col>
              <Col lg={6}>
                <div className="about-stats">
                  <div className="stat-item">
                    <div className="stat-number">65+</div>
                    <div className="stat-label">Years of Excellence</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">18,000+</div>
                    <div className="stat-label">Restaurants Worldwide</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">50M+</div>
                    <div className="stat-label">Happy Customers</div>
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

export default About;

