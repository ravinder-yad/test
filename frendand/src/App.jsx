import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [formData, setFormData] = useState({
    title: "",
    status: "pending",
    description: "",
  });

  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const normalizeTasks = (data) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.tasks)) return data.tasks;
    if (Array.isArray(data?.task)) return data.task;
    return [];
  };

  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/api/tasks");
    const data = await res.json();
    setTasks(normalizeTasks(data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await fetch(`http://localhost:5000/api/tasks/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setEditId(null);
    } else {
      await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    }

    setFormData({
      title: "",
      status: "pending",
      description: "",
    });

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
    });
    fetchTasks();
  };

  const editTask = async (id) => {
    const res = await fetch(`http://localhost:5000/api/tasks/${id}`);
    const data = await res.json();
    const task = data?.task || data;

    setFormData({
      title: task?.title || "",
      status: task?.status || "pending",
      description: task?.description || "",
    });

    setEditId(id);
  };

  const handleSearch = async () => {
    if (!search) {
      fetchTasks();
      return;
    }

    const res = await fetch(
      `http://localhost:5000/api/tasks/search?title=${search}`
    );
    const data = await res.json();
    setTasks(normalizeTasks(data));
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      handleSearch();
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);

  const safeTasks = Array.isArray(tasks) ? tasks : [];

  return (
    <div className="container mt-5">

      {/* FORM */}
      <div className="card p-4 mb-4 shadow">
        <h4>{editId ? "Edit Task " : "Add Task ➕"}</h4>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            className="form-control mb-2"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
          />

          <select
            name="status"
            className="form-control mb-2"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <textarea
            name="description"
            className="form-control mb-2"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />

          <button className="btn btn-primary w-100">
            {editId ? "Update Task" : "Create Task"}
          </button>
        </form>
      </div>

      <div className="card p-4 shadow">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4>Task List </h4>

          <div className="input-group" style={{ width: "250px" }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search task..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button className="btn btn-dark" onClick={handleSearch}>
              
            </button>
          </div>
        </div>

        {safeTasks.length === 0 && <p>No Data Found </p>}

        {safeTasks.map((task) => (
          <div
            key={task._id}
            className="border rounded p-3 mb-2 d-flex justify-content-between align-items-center"
          >
            <div>
              <h5>{task.title}</h5>
              <p className="mb-1">{task.description}</p>
              <span className="badge bg-secondary">{task.status}</span>
            </div>

            <div>
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => editTask(task._id)}
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
