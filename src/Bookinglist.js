import React, { useEffect, useState } from "react";
import axios from "axios";
import Booking from "./Booking";

function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);

  // Fetch bookings
  const fetchBookings = () => {
    setLoading(true);
    axios
      .get("http://localhost:8081/api/booking/all") // ✅ updated URL
      .then((res) => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching bookings 👉", err);
        setError("Failed to fetch booking data");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

    try {
      await axios.delete(`http://localhost:8081/api/booking/${id}`); // ✅ updated URL
      alert("✅ Booking deleted successfully");
      fetchBookings();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to delete booking");
    }
  };

  const handleEdit = (booking) => setSelectedBooking(booking);
  const cancelEdit = () => setSelectedBooking(null);

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>📋 Booking List</h2>

      {selectedBooking && (
        <Booking
          selectedBooking={selectedBooking}
          onUpdate={() => { fetchBookings(); cancelEdit(); }}
          onCancel={cancelEdit}
        />
      )}

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
      {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}
      {!loading && bookings.length === 0 && !error && <p style={{ textAlign: "center", color: "orange" }}>No bookings found</p>}

      {!loading && bookings.length > 0 && (
        <table border="1" cellPadding="10" cellSpacing="0" width="100%">
          <thead style={{ backgroundColor: "#000", color: "#fff" }}>
            <tr>
              <th>ID</th>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Travel Date</th>
              <th>Destination</th>
              <th>Persons</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.customerName}</td>
                <td>{b.email}</td>
                <td>{b.phone}</td>
                <td>{b.travelDate}</td>
                <td>{b.destination}</td>
                <td>{b.persons}</td>
                <td>
                  <button onClick={() => handleEdit(b)}>Edit</button>
                  <button onClick={() => handleDelete(b.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BookingList;
