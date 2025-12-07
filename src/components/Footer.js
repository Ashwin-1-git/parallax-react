import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row>
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="footer-title">🍕 Pizza Hut</h5>
            <p className="footer-text">
              Serving delicious pizzas since 1958. Quality ingredients, 
              authentic recipes, and the love for pizza in every slice.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">📺</a>
            </div>
          </Col>
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5 className="footer-title">Contact Info</h5>
            <ul className="footer-contact">
              <li>📍 123 Pizza Street, NY 10001</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>✉️ info@pizzahut.com</li>
              <li>🕒 Mon-Sun: 10:00 AM - 11:00 PM</li>
            </ul>
          </Col>
        </Row>
        <Row>
          <Col className="text-center mt-4">
            <div className="footer-bottom">
              <p>&copy; 2024 Pizza Hut Clone. All rights reserved.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

