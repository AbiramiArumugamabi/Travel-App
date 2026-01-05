import React from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="dashboard-container">
      
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">✈️</h2>
      </div>

      {/* Main Content */}
      <div className="main">
        <h2 className="welcome">Welcome, Admin 👋</h2>
        <p className="subtitle">Manage bookings & packages easily</p>

        <div className="card-row">

          {/* Booking List (NO IMAGE – ICON ONLY) */}
          <Link to="/BookingList" className="card-link">
            <div className="circle-card">
              <div className="circle icon-circle green">
                📋
              </div>
              <h3>Booking List</h3>
              <p>View & manage bookings</p>
            </div>
          </Link>

          {/* Add Package (IMAGE IN CIRCLE) */}
          <Link to="/AddPackage" className="card-link">
            <div className="circle-card">
              <div className="circle image-circle purple">
                <img
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                  alt="Add Package"
                />
              </div>
              <h3>Add Package</h3>
              <p>Create travel packages</p>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
