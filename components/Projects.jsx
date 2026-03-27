import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

function Projects() {
  const projects = [
    { title: "E-Commerce App", desc: "A full-stack React and Express shopping platform.", img: "https://via.placeholder.com/400x250" },
    { title: "Task Manager", desc: "A responsive MERN stack to-do app with auth.", img: "https://via.placeholder.com/400x250" },
    { title: "Portfolio Website", desc: "A modern responsive layout using React Bootstrap.", img: "https://via.placeholder.com/400x250" },
  ];

  return (
    <Container id="projects" className="py-5">
      <h2 className="text-center mb-5 display-5 fw-bold">My Projects</h2>
      <Row className="g-4">
        {projects.map((p, idx) => (
          <Col key={idx} xs={12} md={6} lg={4}>
            <Card className="h-100 shadow-sm project-card border-0">
              <Card.Img variant="top" src={p.img} />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fw-bold">{p.title}</Card.Title>
                <Card.Text className="text-muted">{p.desc}</Card.Text>
                <Button variant="outline-primary" className="mt-auto stretched-link border-2 font-weight-bold">View Code</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
export default Projects;
