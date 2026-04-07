import React, { useState, useEffect } from "react";
import { addStudent, updateStudent } 
from "../services/studentService";

function AddStudent({ editStudent, refresh }) {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {

    if (editStudent) {
      setStudent(editStudent);
    }

  }, [editStudent]);

  const handleChange = (e) => {

    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (student.id) {

      updateStudent(
        student.id,
        student
      ).then(() => refresh());

    } 
    else {

      addStudent(student)
      .then(() => refresh());

    }

    setStudent({
      name: "",
      email: "",
      course: ""
    });

  };

  return (

    <form onSubmit={handleSubmit}>

      <h3>
        {student.id 
          ? "Update Student" 
          : "Add Student"}
      </h3>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={student.name}
        onChange={handleChange}
        required
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={student.email}
        onChange={handleChange}
        required
      />

      <br /><br />

      <input
        type="text"
        name="course"
        placeholder="Enter Course"
        value={student.course}
        onChange={handleChange}
        required
      />

      <br /><br />

      <button type="submit">

        {student.id 
          ? "Update" 
          : "Add"}

      </button>

    </form>

  );
}

export default AddStudent;