
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:8080/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    email: "",
    course: "",
    age: ""
  };

  const [form, setForm] = useState(emptyForm);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      setError("");
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to load students. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Search students
  const filteredStudents = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    return students.filter((student) =>
      [
        student.name,
        student.email,
        student.course,
        String(student.id)
      ].some((value) =>
        String(value ?? "").toLowerCase().includes(keyword)
      )
    );
  }, [students, search]);

  // Open create modal
  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  // Open edit modal
  const openEditModal = (student) => {
    setEditingId(student.id);
    setForm({
      name: student.name ?? "",
      email: student.email ?? "",
      course: student.course ?? "",
      age: student.age ?? ""
    });
    setShowModal(true);
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Create or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const studentData = {
        name: form.name.trim(),
        email: form.email.trim(),
        course: form.course.trim(),
        age: Number(form.age)
      };

      if (editingId !== null) {
        await axios.put(`${API_URL}/${editingId}`, studentData);
      } else {
        await axios.post(API_URL, studentData);
      }

      setShowModal(false);
      setForm(emptyForm);
      setEditingId(null);

      await fetchStudents();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        "Unable to save student. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await axios.delete(`${API_URL}/${id}`);
      await fetchStudents();
    } catch (err) {
      console.error(err);
      setError("Unable to delete student.");
    }
  };

  const closeModal = () => {
    if (saving) return;
    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>Student<span className="brand-light">Hub</span></span>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span> Dashboard
          </a>

          <a href="#students" className="nav-link">
            <span>♙</span> Students
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">VJ</div>
          <div>
            <strong>Vipul Joshi</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content" id="dashboard">

        {/* Header */}
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Manage your student records.</p>
          </div>

          <div className="admin-badge">
            <span className="online-dot"></span>
            Admin Panel
          </div>
        </header>

        <section className="dashboard-content">

          {/* Statistics */}
          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon blue">♙</div>
              <div>
                <p>Total Students</p>
                <h2>{students.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">✓</div>
              <div>
                <p>Active Records</p>
                <h2>{students.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon purple">▤</div>
              <div>
                <p>Total Courses</p>
                <h2>
                  {new Set(
                    students.map((s) => s.course).filter(Boolean)
                  ).size}
                </h2>
              </div>
            </div>
          </div>

          {/* Student Table Section */}
          <section className="table-card" id="students">

            <div className="table-heading">
              <div>
                <h2>Student Records</h2>
                <p>View and manage all registered students.</p>
              </div>

              <button className="primary-btn" onClick={openCreateModal}>
                <span>+</span> Create Student
              </button>
            </div>

            {/* Search */}
            <div className="table-toolbar">
              <div className="search-box">
                <span>⌕</span>
                <input
                  type="text"
                  placeholder="Search by name, email, course or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                className="refresh-btn"
                onClick={fetchStudents}
                title="Refresh records"
              >
                ↻ Refresh
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="error-message" role="alert">
                {error}
              </div>
            )}

            {/* Table */}
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>STUDENT NAME</th>
                    <th>EMAIL ADDRESS</th>
                    <th>COURSE</th>
                    <th>AGE</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6" className="empty-state">
                        Loading student records...
                      </td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty-state">
                        {search
                          ? "No matching students found."
                          : "No students found. Create your first student!"}
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td className="student-id">#{student.id}</td>

                        <td>
                          <div className="student-name">
                            <div className="student-avatar">
                              {student.name?.charAt(0)?.toUpperCase() || "S"}
                            </div>
                            <strong>{student.name}</strong>
                          </div>
                        </td>

                        <td className="email-cell">{student.email}</td>

                        <td>
                          <span className="course-badge">
                            {student.course}
                          </span>
                        </td>

                        <td>{student.age}</td>

                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-btn"
                              onClick={() => openEditModal(student)}
                              title="Edit student"
                              aria-label={`Edit ${student.name}`}
                            >
                              ✎
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(student.id)}
                              title="Delete student"
                              aria-label={`Delete ${student.name}`}
                            >
                              ♲
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              Showing {filteredStudents.length} of {students.length} students
            </div>
          </section>

          <footer className="footer">
            © 2026 StudentHub. Student Management System.
          </footer>
        </section>
      </main>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2 id="modal-title">
                  {editingId !== null ? "Edit Student" : "Create Student"}
                </h2>
                <p>
                  {editingId !== null
                    ? "Update student information."
                    : "Enter the details to register a new student."}
                </p>
              </div>

              <button
                className="close-btn"
                onClick={closeModal}
                disabled={saving}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter student name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Course</label>
                <input
                  type="text"
                  name="course"
                  placeholder="Enter course name"
                  value={form.course}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  name="age"
                  placeholder="Enter age"
                  min="1"
                  max="120"
                  value={form.age}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId !== null
                      ? "Update Student"
                      : "Create Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
