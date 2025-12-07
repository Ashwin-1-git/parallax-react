import React, { useState } from 'react';
import { Parallax } from 'react-parallax';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your order! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="contact-section">
      <Parallax
        bgImage="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        strength={250}
        className="contact-parallax"
      >
        <div className="contact-overlay">
          <Container>
        <Row>
          <Col className="text-center mb-5">
            <h2 className="section-title">Order Now</h2>
            <p className="section-subtitle">Place your order or get in touch with us</p>
          </Col>
        </Row>
        <Row>
          <Col lg={8} className="mx-auto">
            <Card className="contact-card">
              <Card.Body className="p-4">
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>Your Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label>Order Details</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={3}
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us what you'd like to order"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <div className="text-center">
                    <Button 
                      type="submit" 
                      variant="warning" 
                      size="lg"
                      className="submit-btn"
                    >
                      Place Order
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row className="mt-5">
          <Col md={4} className="text-center mb-4 mb-md-0">
            <div className="contact-info">
              <div className="contact-icon">📍</div>
              <h5>Address</h5>
              <p>123 Pizza Street<br />New York, NY 10001</p>
            </div>
          </Col>
          <Col md={4} className="text-center mb-4 mb-md-0">
            <div className="contact-info">
              <div className="contact-icon">📞</div>
              <h5>Phone</h5>
              <p>+1 (555) 123-4567<br />+1 (555) 123-4568</p>
            </div>
          </Col>
          <Col md={4} className="text-center">
            <div className="contact-info">
              <div className="contact-icon">✉️</div>
              <h5>Email</h5>
              <p>info@pizzahut.com<br />orders@pizzahut.com</p>
            </div>
          </Col>
        </Row>
          </Container>
        </div>
      </Parallax>
    </section>
  );
};

export default Contact;

