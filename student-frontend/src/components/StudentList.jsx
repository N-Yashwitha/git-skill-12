import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } 
from "../services/studentService";

function StudentList({ onEdit }) {

  const [students, setStudents] = useState([]);

  const fetchStudents = () => {

    getStudents()
      .then((res) => {
        setStudents(res.data);
      })
      .catch((error) => {
        console.error(error);
      });

  };

  useEffect(() => {

    fetchStudents();

  }, []);

  const handleDelete = (id) => {

    deleteStudent(id)
      .then(() => fetchStudents());

  };

  return (

    <div>

      <h3>Student List</h3>

      <table border="1">

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {students.map((student) => (

            <tr key={student.id}>

              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>

              <td>

                <button
                  onClick={() =>
                    onEdit(student)}
                >
                  Update
                </button>

                <button
                  onClick={() =>
                    handleDelete(
                      student.id
                    )}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default StudentList;