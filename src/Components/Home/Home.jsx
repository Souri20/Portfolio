import React from "react";
import { Typography } from "antd";

const { Title, Paragraph } = Typography;

const Home = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
        width: "100%",
        maxWidth: "900px",
        margin: "0 auto",
        overflow: "auto",
        height : 500,
        marginTop:"40px",
        padding:"20px"
      }}
    >
      <div style={{
        marginLeft:"100px"
      }}>
        <Title level={3}>ABOUT ME</Title>
      <Paragraph style={{ marginBottom: "5px" }}>
        I’m a passionate and versatile full-stack developer with a keen interest in exploring cutting-edge technologies. My journey in web development has been driven by continuous learning and adapting to emerging trends.
      </Paragraph>

      <Title level={4}>What I do!</Title>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginTop: "10px",
          justifyContent: "center"
        }}
      >
        <div
          style={{
            flex: "0.2 0.2 30%",
            backgroundColor: "#ffebd1",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <Paragraph strong>Web Development:</Paragraph>
          <Paragraph>
            I love working with NEXT.js to build scalable, fast, and user-friendly applications. It’s my go-to framework for modern web projects.
          </Paragraph>
        </div>

        <div
          style={{
            flex: "0.2 0.2 30%",
            backgroundColor: "#f9f9f9",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <Paragraph strong>App Development:</Paragraph>
          <Paragraph>
            I focus on building intuitive, efficient apps with user-centric design and modern technologies that make a real impact.
          </Paragraph>
        </div>

        <div
          style={{
            flex: "0.2 0.2 30%",
            backgroundColor: "#f9f9f9",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <Paragraph strong>UI/UX Designing:</Paragraph>
          <Paragraph>
            I’m passionate about crafting visually appealing and intuitive interfaces that deliver delightful user experiences.
          </Paragraph>
        </div>

        <div
          style={{
            flex: "0.2 0.2 30%",
            backgroundColor: "#ffebd1",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <Paragraph strong>Mentorship:</Paragraph>
          <Paragraph>
            Sharing knowledge and mentoring others is a core part of my journey. I love giving back to the dev community.
          </Paragraph>
        </div>     
      </div>
    </div>
  );
};

export default Home;