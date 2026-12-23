
import React, { useEffect, useState } from "react";
import { studentAPI } from "../services/api";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    department: ""
  });

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getAll();
      setStudents(response.data);
    } catch (error) {
      setMessage("Unable to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const studentData = {
        ...form,
        age: Number(form.age)
      };

      if (editId) {
        await studentAPI.update(editId, studentData);
        setMessage("Student updated successfully!");
      } else {
        await studentAPI.create(studentData);
        setMessage("Student added successfully!");
      }

      resetForm();
      fetchStudents();

    } catch (error) {
      setMessage(error.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (student) => {
    setEditId(student._id);
    setForm({
      name: student.name || "",
      email: student.email || "",
      age: student.age || "",
      department: student.department || ""
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await studentAPI.delete(id);
      setMessage("Student deleted successfully!");
      fetchStudents();
    } catch (error) {
      setMessage("Unable to delete student");
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      age: "",
      department: ""
    });
    setEditId(null);
    setShowForm(false);
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="students-page">

      <div className="page-heading student-heading">
        <div>
          <h1>Students</h1>
          <p>Manage all student records</p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Student
        </button>
      </div>

      {message && (
        <div className="success-message">
          {message}
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      {showForm && (
        <div className="form-card">
          <div className="form-heading">
            <h2>{editId ? "Edit Student" : "Add New Student"}</h2>
            <button className="close-btn" onClick={resetForm}>
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input
                name="name"
                placeholder="Student Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                name="age"
                type="number"
                min="1"
                placeholder="Age"
                value={form.age}
                onChange={handleChange}
                required
              />

              <input
                name="department"
                placeholder="Department (IT, CSE...)"
                value={form.department}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={resetForm}>
                Cancel
              </button>

              <button type="submit" className="add-btn">
                {editId ? "Update Student" : "Save Student"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">

        <div className="table-heading">
          <div>
            <h2>All Students</h2>
            <p>{students.length} students registered</p>
          </div>

          <div className="search-box">
            <Search size={18} />
            <input
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">Loading students...</td>
                </tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="6">No students found</td>
                </tr>
              ) : (
                filteredStudents.map((student, index) => (
                  <tr key={student._id}>
                    <td>{index + 1}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.age}</td>
                    <td>
                      <span className="department-badge">
                        {student.department}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(student)}
                          title="Edit"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(student._id)}
                          title="Delete"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Students;
