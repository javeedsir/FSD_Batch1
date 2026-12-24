import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function OwnerRoutes() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [routes, setRoutes] = useState([]);
  const [route, setRoute] = useState({
    origin: "",
    destination: ""
  });

  const [editingId, setEditingId] = useState(null);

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
    setRoute({
      ...route,
      [e.target.name]: e.target.value
    });
  };

  const addRoute = async () => {
    if (!route.origin || !route.destination) {
      alert("Please enter both origin and destination");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:4142/routes",
        {
          origin: route.origin,
          destination: route.destination
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Route Added Successfully");
      resetForm();
      fetchRoutes();
    } catch (error) {
      console.log(error);
      alert("Failed to add route");
    }
  };

  const updateRoute = async () => {
    if (!route.origin || !route.destination) {
      alert("Please enter both origin and destination");
      return;
    }

    try {
      await axios.put(
        "http://localhost:4142/routes",
        {
          routeId: editingId,
          origin: route.origin,
          destination: route.destination
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Route Updated Successfully");
      resetForm();
      fetchRoutes();
    } catch (error) {
      console.log(error);
      alert("Failed to update route");
    }
  };

  const deleteRoute = async (id) => {
    if (window.confirm("Are you sure you want to delete this route?")) {
      try {
        await axios.delete(`http://localhost:4142/routes/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert("Route Deleted Successfully");
        fetchRoutes();
      } catch (error) {
        console.log(error);
        alert("Failed to delete route");
      }
    }
  };

  const editRoute = (r) => {
    setRoute({
      origin: r.origin,
      destination: r.destination
    });
    setEditingId(r.routeId);
  };

  const resetForm = () => {
    setRoute({
      origin: "",
      destination: ""
    });
    setEditingId(null);
  };

  return (
    <div className="container mt-4">
      <button
        className="btn btn-dark mb-3"
        onClick={() => navigate("/flightOwnerDashboard")}
      >
        ← Back Dashboard
      </button>

      <h2>Route Management</h2>

      {/* Form */}
      <div className="card p-4 mb-4">
        <div className="row">
          <div className="col-md-5">
            <input
              className="form-control mb-2"
              name="origin"
              placeholder="Origin City"
              value={route.origin}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-2 text-center">
            <h5 className="mt-1">→</h5>
          </div>
          <div className="col-md-5">
            <input
              className="form-control mb-2"
              name="destination"
              placeholder="Destination City"
              value={route.destination}
              onChange={handleChange}
            />
          </div>
        </div>

        {editingId ? (
          <button className="btn btn-warning mt-2" onClick={updateRoute}>
            Update Route
          </button>
        ) : (
          <button className="btn btn-primary mt-2" onClick={addRoute}>
            Add Route
          </button>
        )}
      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Route ID</th>
            <th>Origin</th>
            <th>Destination</th>
            <th>Route</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {routes.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center">No routes found</td>
            </tr>
          ) : (
            routes.map((r) => (
              <tr key={r.routeId}>
                <td>{r.routeId}</td>
                <td>{r.origin}</td>
                <td>{r.destination}</td>
                <td>
                  <span className="badge bg-info">
                    {r.origin} ✈ {r.destination}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => editRoute(r)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteRoute(r.routeId)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default OwnerRoutes;