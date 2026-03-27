import React from 'react';
import { Container, Row, Col, Badge, Button } from 'react-bootstrap';

function Hero() {
  return (
    <div id="home" className="bg-light text-dark py-5">
      <Container className="text-center py-5">
        <Row className="justify-content-center">
          <Col md={8}>
            <h1 className="display-4 fw-bold">Hello, I'm <span className="text-primary">A Full Stack Developer</span></h1>
            <p className="lead mt-3">
              Building modern, responsive web applications. <Badge bg="success" className="ms-2">Available for Hire</Badge>
            </p>
            <Button variant="primary" size="lg" href="#projects" className="mt-4 px-5 rounded-pill shadow-sm">
              View My Work
            </Button>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
export default Hero;
