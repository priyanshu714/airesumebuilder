import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const [id, setId] = useState(null);

  const API = "http://localhost:5000/api/v1";

  // GET ALL STUDENTS
  const getStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data.product);
  };

  useEffect(() => {
    getStudents();
  }, []);

  // POST / UPDATE STUDENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const student = {
      name,
      email,
      age,
      course,
    };

    if (id) {
      await axios.put(`${API}/${id}`, student);
      alert("Student Updated");
    } else {
      await axios.post(API, student);
      alert("Student Added");
    }

    setName("");
    setEmail("");
    setAge("");
    setCourse("");
    setId(null);

    getStudents();
  };

  // GET STUDENT BY ID FOR EDITING
  const handleEdit = (student) => {
    setId(student._id);
    setName(student.name);
    setEmail(student.email);
    setAge(student.age);
    setCourse(student.course);
  };

  // DELETE STUDENT
  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    alert("Student Deleted");
    getStudents();
  };

  return (
    <div>
      <h1>Student Management</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <button type="submit">{id ? "Update Student" : "Add Student"}</button>
      </form>

      <hr />

      <h2>All Students</h2>

      <div>
        {students.map((student) => (
          <div
            key={student._id}
            style={{
              border: "1px solid black",
              padding: "15px",
              margin: "10px",
              width: "300px",
              borderRadius: "10px",
            }}
          >
            <h3>{student.name}</h3>

            <p>Email: {student.email}</p>
            <p>Age: {student.age}</p>
            <p>Course: {student.course}</p>

            <button onClick={() => handleEdit(student)}>Edit</button>

            <button onClick={() => handleDelete(student._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
