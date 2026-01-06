
import React from "react";
import { Card, Avatar, Typography, Space, Button } from "antd";
import {
  FacebookOutlined,
  LinkedinOutlined,
  TwitterOutlined,
  GithubOutlined,
  MobileOutlined,
  MailOutlined,
  EnvironmentOutlined,
  DownloadOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

const ProfileCard = () => {
  return (
    <div style={{ position: "relative", width: 380, margin: "10px", marginTop:'60px' }}>
      {/* Overlapping Avatar */}
      <div
        style={{
          position: "absolute",
          top: -60, // half above the card
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1,
        }}
      >
        <Avatar
          size={130}
          src="https://media.licdn.com/dms/image/v2/D5603AQHKhl9FnuJAVw/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1718257478004?e=1769040000&v=beta&t=D-WPrJiJAo0BKLhu9O17ldXQVfR6pzqDl0ZUiB7flHI" // your image path from public/Static
          style={{ border: "4px solid white", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
        />
      </div>

      {/* Main Card */}
      <Card
        style={{
          width: 380,
          borderRadius: 12,
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          textAlign: "center",
          paddingTop: 40, // add padding so text doesn't overlap avatar
          height:540
          
        }}
      >
        <Title level={4}>Sourabh Kumbhar</Title>
        <Text type="secondary">FullStack Developer</Text>

        <Space
          direction="horizontal"
          size="large"
          style={{ margin: "15px 0", justifyContent: "center", width: "100%" }}
        >
          <FacebookOutlined style={{ fontSize: 20, color: "skyblue" }} />
          <LinkedinOutlined style={{ fontSize: 20, color: "skyblue" }} />
          <TwitterOutlined style={{ fontSize: 20, color: "skyblue" }} />
          <GithubOutlined style={{ fontSize: 20, color: "skyblue" }} />
        </Space>

        <Space direction="vertical" style={{ marginTop: 10 }}>
          <div style={{ display: "flex", gap: "15px" }}>
            <MobileOutlined style={{ fontSize: 20, color: "#ee5646" }} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <Text>Phone</Text>
              <Text>+91-8208025947</Text>
            </div>
          </div>

          <div style={{ display: "flex", gap: "15px" }}>
            <MailOutlined style={{ fontSize: 20, color: "#fcad45" }} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <Text>Email</Text>
              <Text>sourabh.kumbhar00@gmail.com</Text>
            </div>
          </div>

          <div style={{ display: "flex", gap: "15px" }}>
            <EnvironmentOutlined style={{ fontSize: 20, color: "#ea5759" }} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <Text>Location</Text>
              <Text>Pune, India</Text>
            </div>
          </div>
        </Space>

        {/* <Button
          type="primary"
          icon={<DownloadOutlined />}
          style={{
            marginTop: 20,
            backgroundColor: "#fa8c16",
            borderColor: "#fa8c16",
          }}
        >
          Download Resume
        </Button> */}
      </Card>
    </div>
  );
};

export default ProfileCard;
