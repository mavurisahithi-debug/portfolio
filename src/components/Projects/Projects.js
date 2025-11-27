import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import js from "../../Assets/Projects/js.jpeg";
import python from "../../Assets/Projects/python.jpg";
import bootstrap from "../../Assets/Projects/bootstrap.jpg";
import hc from "../../Assets/Projects/hc.jpg";
import dbms from "../../Assets/Projects/dbms.jpg";
import cp from "../../Assets/Projects/cp.jpeg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few skills I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
           imgPath={hc} 
              isBlog={false}
              title="HTML & CSS"
              description="Hypertext Markup Language (HTML) is the standard markup language for documents designed to be displayed in a web browser. CSS, is a powerful tool in web development that helps to separate the structure of a website from its presentation. The primary function of CSS is to define the styling and layout of web pages, making them more visually appealing, user-friendly, and accessible."
              ghLink="https://github.com/soumyajit4419/Chatify"
              demoLink="https://chatify-49.web.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bootstrap}
              isBlog={false}
          title="Bootstrap"
              description="Bootstrap enables designers and developers to build completely responsive websites quickly. It can be considered the most popular CSS framework for developing responsive and Mobile-First applications."
              ghLink="https://github.com/soumyajit4419/Editor.io"
              demoLink="https://editor.soumya-jit.tech/"              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={js}
              isBlog={false}
              title="Javascript"
              description="JavaScript is an important programming language for web development because it's used to create interactive and responsive web pages and applications. Most Web applications, such as a search engine, work because of an interaction between the user's device (e.g. computer, phone or tablet) and a remote server."
              ghLink="https://github.com/soumyajit4419/Plant_AI"
              demoLink="https://plant49-ai.herokuapp.com/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={dbms}
              isBlog={false}
              title="DBMS"
              description="Different types of DBMS can be used for organizing and managing data, such as relational DBMS, NoSQL DBMS, and Object-oriented DBMS.A DBMS provides several functions that help you manage data effectively and securely."
              ghLink="https://github.com/soumyajit4419/AI_For_Social_Good"
              demoLink="https://www.youtube.com/watch?v=dQw4w9WgXcQ&ab_channel=RickAstley" 
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={python}
              isBlog={false}
              title="PYTHON"
              description="Python is a versatile and beginner-friendly programming language that has gained immense popularity due to its simplicity and readability. Created by Guido van Rossum in the late 1980s, Python has evolved into one of the most widely used languages in various domains such as web development, data analysis, artificial intelligence (AI), and machine learning (ML)."
              ghLink="https://github.com/soumyajit4419/Face_And_Emotion_Detection"
              // demoLink="https://blogs.soumya-jit.tech/"      <--------Please include a demo link here 
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cp}
              isBlog={false}
              title="C Programming"
              description="The C programming language is a middle-level language that may be used to construct system applications and software in both high-level and low-level languages. The importance of this programming language grew throughout time as it became capable of developing system software and operating systems."
              ghLink="https://github.com/soumyajit4419/Bits-0f-C0de"
             // demoLink="https://blogs.soumya-jit.tech/"        <--------Please include a demo link here 
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
