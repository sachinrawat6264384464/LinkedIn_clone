import React from "react";

function Education() {
  const schools = [
    { degree: "B.Tech in CS", institute: "XYZ University", year: "2020-2024" },
  ];

  return (
    <div className="bg-white rounded shadow p-6 mt-6">
      <h3 className="text-xl font-bold mb-4">Education</h3>
      {schools.map((school, index) => (
        <div key={index} className="mb-3">
          <h4 className="font-semibold">{school.degree}</h4>
          <p className="text-gray-600">{school.institute} | {school.year}</p>
        </div>
      ))}
    </div>
  );
}

export default Education;
