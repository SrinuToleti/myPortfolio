import React from "react";
import ProgressBar from "./UI/ProgressBar";

const skills = [
  { name: "React.js / Next.js", level: 95, color: "from-blue-500 to-purple-600" },
  { name: "React Native", level: 88, color: "from-indigo-500 to-blue-600" },
  { name: "JavaScript / TypeScript", level: 90, color: "from-blue-500 to-purple-600" },
  { name: "Tailwind CSS / Material UI", level: 92, color: "from-blue-500 to-purple-600" },
  { name: "Orion Styling", level: 80, color: "from-blue-500 to-purple-600" },
  { name: ".NET Core", level: 85, color: "from-blue-500 to-purple-600" }
];

function SkillsSection() {
  return (
    <section id="skills" className="py-5 bg-light text-dark">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Skills</h2>
        <div className="row g-4">
          {skills.map((skill, i) => (
            <div className="col-md-6" key={i}>
              <h6 className="fw-semibold">{skill.name}</h6>
              <ProgressBar level={skill.level} color={skill.color} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
