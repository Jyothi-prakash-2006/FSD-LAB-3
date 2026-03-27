import React from 'react';
import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  }

  return (
    <div id="contact" className="bg-light py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <h2 className="text-center mb-4 display-5 fw-bold">Get In Touch</h2>
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4 p-md-5">
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="formName">
                    <Form.Label className="fw-medium">Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter your name" required />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label className="fw-medium">Email Address</Form.Label>
                    <Form.Control type="email" placeholder="Enter your email" required />
                  </Form.Group>
                  <Form.Group className="mb-4" controlId="formMessage">
                    <Form.Label className="fw-medium">Message</Form.Label>
                    <Form.Control as="textarea" rows={4} placeholder="Your message..." required />
                  </Form.Group>
                  <Button variant="primary" type="submit" className="w-100 py-2 fw-bold rounded-pill">
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
export default Contact;
