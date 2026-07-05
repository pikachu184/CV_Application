import { useState } from "react";
import "../styles/Form.css";

function Experience() {
  const [isEditing, setIsEditing] = useState(true);

  const [experience, setExperience] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    to: "",
  });

  const handleChange = (e) => {
    setExperience({
      ...experience,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <div className="card">
      <h2>Experience</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={experience.company}
            onChange={handleChange}
          />

          <input
            type="text"
            name="position"
            placeholder="Position"
            value={experience.position}
            onChange={handleChange}
          />

          <textarea
            name="responsibilities"
            placeholder="Responsibilities"
            value={experience.responsibilities}
            onChange={handleChange}
          />

          <input
            type="text"
            name="from"
            placeholder="From"
            value={experience.from}
            onChange={handleChange}
          />

          <input
            type="text"
            name="to"
            placeholder="To"
            value={experience.to}
            onChange={handleChange}
          />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <>
          <p><strong>Company:</strong> {experience.company}</p>

          <p><strong>Position:</strong> {experience.position}</p>

          <p>
            <strong>Responsibilities:</strong>
            {experience.responsibilities}
          </p>

          <p>
            <strong>Duration:</strong>
            {experience.from} - {experience.to}
          </p>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>
        </>
      )}
    </div>
  );
}

export default Experience;