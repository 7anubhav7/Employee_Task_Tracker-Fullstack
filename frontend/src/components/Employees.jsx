import React, { useState, useEffect } from "react";
import { employeesAPI } from "../services/api";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    position: "",
    department: "",
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await employeesAPI.getAll();
      setEmployees(response.data);
    } catch (err) {
      setError("Failed to load employees");
      console.error("Error fetching employees:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      position: "",
      department: "",
    });
    setEditingEmployee(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEmployee) {
        await employeesAPI.update(editingEmployee.id, formData);
      } else {
        await employeesAPI.create(formData);
      }
      resetForm();
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save employee");
      console.error("Error saving employee:", err);
    }
  };

  const handleEdit = (employee) => {
    setFormData({
      name: employee.name,
      email: employee.email,
      position: employee.position,
      department: employee.department,
    });
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await employeesAPI.delete(id);
      fetchEmployees();
    } catch (err) {
      setError("Failed to delete employee");
      console.error("Error deleting employee:", err);
    }
  };

  if (loading) {
    return <div className="loading">Loading employees...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Employees</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          Add Employee
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {/* Employee Form */}
      {showForm && (
        <div className="card mb-6">
          <h3 className="text-xl font-bold mb-4">
            {editingEmployee ? "Edit Employee" : "Add New Employee"}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Position</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>
            </div>
            <div className="flex gap-4 mt-4">
              <button type="submit" className="btn btn-primary">
                {editingEmployee ? "Update" : "Create"} Employee
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Employees List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map((employee) => (
          <div key={employee.id} className="card">
            <div className="mb-4">
              <h3 className="text-lg font-bold">{employee.name}</h3>
              <p className="text-gray-600">{employee.email}</p>
              <p className="text-sm text-gray-500">{employee.position}</p>
              <p className="text-sm text-blue-600 font-semibold">
                {employee.department}
              </p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold mb-2">
                Tasks ({employee.tasks.length})
              </h4>
              {employee.tasks.length > 0 ? (
                <div className="space-y-2">
                  {employee.tasks.slice(0, 3).map((task) => (
                    <div
                      key={task.id}
                      className="text-sm p-2 bg-gray-50 rounded"
                    >
                      <div className="font-medium">{task.title}</div>
                      <span
                        className={`badge badge-${task.status
                          .toLowerCase()
                          .replace("_", "-")}`}
                      >
                        {task.status.replace("_", " ")}
                      </span>
                    </div>
                  ))}
                  {employee.tasks.length > 3 && (
                    <div className="text-sm text-gray-500 text-center">
                      +{employee.tasks.length - 3} more tasks
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No tasks assigned</p>
              )}
            </div>

            <div className="flex gap-2">
              <button
                className="btn btn-secondary btn-sm flex-1"
                onClick={() => handleEdit(employee)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm flex-1"
                onClick={() => handleDelete(employee.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {employees.length === 0 && !loading && (
        <div className="card text-center">
          <p className="text-gray-500">
            No employees found. Add your first employee!
          </p>
        </div>
      )}
    </div>
  );
};

export default Employees;
