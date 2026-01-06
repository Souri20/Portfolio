import React from "react";
import "./Work.css";

const Work = () => {

    // workData.js
 const workData = [
  {
    role: "Software Engineer",
    duration: "2022 - 2024",
    company: "SLK Softwares Services Pvt. Ltd. (Pune)",
    project: "Temperature Product Advisor",
    contributions: [
      "Developed UI features with React, hooks, validations, and React Router.",
      "Implemented global state management using Redux Toolkit.",
      "Built UI with MUI and Bootstrap libraries.",
      "Created RESTful APIs in Node.js (Express) for calculations and dropdowns.",
      "Integrated third-party APIs including image processing.",
      "Enhanced error handling with custom error classes.",
      "Conducted code reviews ensuring best practices and high quality."
    ]
  },
  {
    role: "Associate Software Engineer",
    duration: "2021 - 2022",
    company: "SLK Softwares Services Pvt. Ltd. (Bengaluru)",
    project: "Level Product Advisor",
    contributions: [
      "Developed backend APIs using Node.js (Express) and Azure Cosmos DB.",
      "Automated Excel-to-database loading scripts for efficiency.",
      "Designed scalable NoSQL schema in Cosmos DB.",
      "Created centralized API for shared functionalities across apps.",
      "Implemented Redis caching, reducing API response times by 40%.",
      "Performed database updates per client requests.",
      "Participated in Agile processes and demoed user stories to stakeholders."
    ]
  }
];
  return (
    <div className="work-container">
      <h1 className="work-title">Work Experience</h1>

      {workData.map((job, index) => (
        <div key={index} className="work-card">
          <h2 className="role">{job.role}</h2>
          <p className="duration"><strong>{job.duration}</strong></p>
          <p className="company">{job.company}</p>
          <p className="project"><strong>Project:</strong> {job.project}</p>
          <ul className="contributions">
            {job.contributions.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Work;