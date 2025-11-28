import React, { useState, useEffect } from "react";
import { dashboardAPI } from "../services/api";

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getSummary();
      setSummary(response.data);
    } catch (err) {
      setError("Failed to load dashboard data");
      console.error("Error fetching dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!summary) {
    return <div className="error">No data available</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>

      {/* Summary Cards - Compact version */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card text-center p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">
            Total Employees
          </h3>
          <p className="text-2xl font-bold text-blue-600">
            {summary.totals.employees}
          </p>
        </div>

        <div className="card text-center p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">
            Total Tasks
          </h3>
          <p className="text-2xl font-bold text-green-600">
            {summary.totals.tasks}
          </p>
        </div>

        <div className="card text-center p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-1">
            Completion Rate
          </h3>
          <p className="text-2xl font-bold text-purple-600">
            {summary.totals.completionRate}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tasks by Status */}
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Tasks by Status</h3>
          <div className="space-y-3">
            {Object.entries(summary.tasksByStatus).map(([status, count]) => (
              <div key={status} className="flex justify-between items-center">
                <span
                  className={`badge badge-${status
                    .toLowerCase()
                    .replace("_", "-")}`}
                >
                  {status.replace("_", " ")}
                </span>
                <span className="font-bold">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tasks by Priority */}
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Tasks by Priority</h3>
          <div className="space-y-3">
            {Object.entries(summary.tasksByPriority).map(
              ([priority, count]) => (
                <div
                  key={priority}
                  className="flex justify-between items-center"
                >
                  <span className={`badge badge-${priority.toLowerCase()}`}>
                    {priority}
                  </span>
                  <span className="font-bold">{count}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="card mt-8">
        <h3 className="text-xl font-bold mb-4">Recent Tasks</h3>
        <div className="space-y-3">
          {summary.recentTasks.map((task) => (
            <div
              key={task.id}
              className="flex justify-between items-center p-3 border rounded"
            >
              <div>
                <h4 className="font-semibold">{task.title}</h4>
                <p className="text-sm text-gray-600">
                  Assigned to: {task.employee.name}
                </p>
              </div>
              <span
                className={`badge badge-${task.status
                  .toLowerCase()
                  .replace("_", "-")}`}
              >
                {task.status.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Employees */}
      <div className="card mt-8">
        <h3 className="text-xl font-bold mb-4">Top Employees (Most Tasks)</h3>
        <div className="space-y-3">
          {summary.topEmployees.map((employee) => (
            <div
              key={employee.id}
              className="flex justify-between items-center p-3 border rounded"
            >
              <div>
                <h4 className="font-semibold">{employee.name}</h4>
                <p className="text-sm text-gray-600">{employee.department}</p>
              </div>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                {employee.taskCount} tasks
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
