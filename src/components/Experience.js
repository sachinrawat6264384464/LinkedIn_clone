import React from "react";

function Experience() {
  const jobs = [
    { role: "Frontend Developer", company: "Tech Solutions", duration: "2023-2024" },
    { role: "Intern", company: "Startup XYZ", duration: "2022-2023" },
  ];

  return (
    <div className="bg-white rounded shadow p-6 mt-6">
      <h3 className="text-xl font-bold mb-4">Experience</h3>
      {jobs.map((job, index) => (
        <div key={index} className="mb-3">
          <h4 className="font-semibold">{job.role}</h4>
          <p className="text-gray-600">{job.company} | {job.duration}</p>
        </div>
      ))}
    </div>
  );
}

export default Experience;
