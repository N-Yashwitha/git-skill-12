import React, { useState } from "react";

import AddStudent 
from "./components/AddStudent";

import StudentList 
from "./components/StudentList";

function App() {

  const [editStudent, setEditStudent] 
  = useState(null);

  const refresh = () => {

    window.location.reload();

  };

  return (

    <div>

      <h2>
        Student Management System
      </h2>

      <AddStudent
        editStudent={editStudent}
        refresh={refresh}
      />

      <br />

      <StudentList
        onEdit={setEditStudent}
      />

    </div>

  );
}

export default App;