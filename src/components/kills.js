

function kills() {
  const skills = ["React", "Django", "Node.js", "JavaScript", "Tailwind CSS"];

  return (
    <div className="bg-white rounded shadow p-6 mt-6">
      <h3 className="text-xl font-bold mb-4">Skills</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">{skill}</span>
        ))}
      </div>
    </div>
  );
}

export default kills;
