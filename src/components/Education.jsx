import { useState } from "react";
import "../styles/Form.css";

function Education() {
  const [isEditing, setIsEditing] = useState(true);

  const [education, setEducation] = useState({
    school: "",
    degree: "",
    date: "",
  });

  const handleChange = (e) => {
    setEducation({
      ...education,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <div className="card">
      <h2>Education</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="school"
            placeholder="School/College Name"
            value={education.school}
            onChange={handleChange}
          />

          <input
            type="text"
            name="degree"
            placeholder="Degree"
            value={education.degree}
            onChange={handleChange}
          />

          <input
            type="text"
            name="date"
            placeholder="Study Date"
            value={education.date}
            onChange={handleChange}
          />

          <button type="submit">Submit</button>
        </form>
      ) : (
        <>
          <p><strong>School:</strong> {education.school}</p>
          <p><strong>Degree:</strong> {education.degree}</p>
          <p><strong>Date:</strong> {education.date}</p>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>
        </>
      )}
    </div>
  );
}

export default Education;