import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ManageRoutes() {
  const [routes, setRoutes] = useState([]);
  const [route, setRoute] = useState({
    origin: "",
    destination: ""
  });
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const response = await axios.get("http://localhost:4142/routes", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRoutes(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setRoute({ ...route, [e.target.name]: e.target.value });
  };

  const addRoute = async () => {
    if (!route.origin || !route.destination) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:4142/routes", route, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Route Added");
      resetForm();
      fetchRoutes();
    } catch (error) {
      console.log(error);
    }
  };

  const updateRoute = async () => {
    try {
      await axios.put("http://localhost:4142/routes", { ...route, routeId: editingId }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Route Updated");
      resetForm();
      fetchRoutes();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteRoute = async (id) => {
    if (window.confirm("Delete this route?")) {
      try {
        await axios.delete(`http://localhost:4142/routes/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert("Route Deleted");
        fetchRoutes();
      } catch (error) {
        console.log(error);
      }
    }
  };

  const editRoute = (r) => {
    setRoute({ origin: r.origin, destination: r.destination });
    setEditingId(r.routeId);
  };

  const resetForm = () => {
    setRoute({ origin: "", destination: "" });
    setEditingId(null);
  };

  return (
    <div className="admin-table-page">
      <div className="admin-table-header">
        <h2>🛫 Route Management</h2>
        <button className="btn btn-dark" onClick={() => navigate("/adminDashboard")}>
          Back Dashboard
        </button>
      </div>

      <div className="admin-table-container">
        {/* Add Route Form */}
        <div className="card p-3 mb-4">
          <div className="row">
            <div className="col-md-5">
              <input
                className="form-control"
                name="origin"
                placeholder="Origin"
                value={route.origin}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2 text-center">
              <h5>→</h5>
            </div>
            <div className="col-md-5">
              <input
                className="form-control"
                name="destination"
                placeholder="Destination"
                value={route.destination}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="mt-3">
            {editingId ? (
              <button className="btn btn-warning" onClick={updateRoute}>Update Route</button>
            ) : (
              <button className="btn btn-primary" onClick={addRoute}>Add Route</button>
            )}
          </div>
        </div>

        {/* Routes Table */}
        <table className="table modern-admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Origin</th>
              <th>Destination</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.routeId}>
                <td>{r.routeId}</td>
                <td>{r.origin}</td>
                <td>{r.destination}</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => editRoute(r)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteRoute(r.routeId)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageRoutes;