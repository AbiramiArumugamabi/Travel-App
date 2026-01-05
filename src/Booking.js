import React, { useEffect, useState } from "react";
import axios from "axios";

function Booking({ selectedBooking, onUpdate, onCancel }) {
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    travelDate: "",
    destination: "",
    persons: ""
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Prefill form if editing
  useEffect(() => {
    if (selectedBooking) {
      setFormData({
        customerName: selectedBooking.customerName,
        email: selectedBooking.email,
        phone: selectedBooking.phone,
        travelDate: selectedBooking.travelDate,
        destination: selectedBooking.destination,
        persons: selectedBooking.persons
      });
    }
  }, [selectedBooking]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");

    const bookingData = {
      customerName: formData.customerName,
      email: formData.email,
      phone: formData.phone,
      destination: formData.destination,
      persons: Number(formData.persons),
      travelDate: formData.travelDate
    };

    try {
      if (selectedBooking) {
        // EDIT MODE
        await axios.put(
          `http://localhost:8081/api/booking/${selectedBooking.id}`,
          bookingData,
          { headers: { "Content-Type": "application/json" } }
        );
        setSuccessMessage(
          "✅ Your booking has been updated successfully. We will contact you if needed."
        );
        onUpdate();
      } else {
        // ADD MODE
        await axios.post(
          "http://localhost:8081/api/booking/add",
          bookingData,
          { headers: { "Content-Type": "application/json" } }
        );
        setSuccessMessage(
          "✅ Thank you! Your booking is confirmed. We will reach out to you shortly."
        );
      }

      // Reset form
      setFormData({
        customerName: "",
        email: "",
        phone: "",
        travelDate: "",
        destination: "",
        persons: ""
      });
    } catch (error) {
      console.error("Booking Error Details:", {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data
      });
      alert(`❌ Operation Failed: ${error.response?.data || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Show success page
  if (successMessage) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h2 style={{ textAlign: "center" }}>{successMessage}</h2>
          <button
            onClick={() => setSuccessMessage("")}
            style={{ ...styles.button, marginTop: "20px" }}
          >
            Book Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {selectedBooking ? "Edit Booking" : "Book Now"}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            placeholder="Name"
            style={styles.input}
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            style={styles.input}
            required
          />

          <input
            type="date"
            name="travelDate"
            value={formData.travelDate}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <select
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select Destination</option>
            <option value="Goa">Goa</option>
            <option value="New York">New York</option>
            <option value="Paris">Paris</option>
            <option value="Bali">Bali</option>
            <option value="Kerala">Kerala</option>
            <option value="Darjeeling">Darjeeling</option>
            <option value="Maldives">Maldives</option>
            <option value="Venice,Italy">Venice,Italy</option>
            <option value="Thailand">Thailand</option>
            <option value="Manali">Manali</option>
            <option value="Agra">Agra</option>
            <option value="China">China</option>
            <option value="Vietnam">Vietnam</option>
            <option value="Dubai">Dubai</option>
          </select>

          <input
            type="number"
            name="persons"
            value={formData.persons}
            onChange={handleChange}
            placeholder="No of Persons"
            style={styles.input}
            required
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading
              ? "Processing..."
              : selectedBooking
              ? "Update Booking"
              : "Book Now"}
          </button>

          {selectedBooking && (
            <button
              type="button"
              onClick={onCancel}
              style={{ ...styles.button, background: "gray", marginTop: "10px" }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f2f2f2" },
  card: { width: "500px", background: "#fff", padding: "30px", borderRadius: "15px", boxShadow: "0 10px 25px rgba(0,0,0,0.15)" },
  title: { textAlign: "center", marginBottom: "20px" },
  input: { width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #ccc" },
  button: { width: "100%", padding: "12px", background: "#000", color: "#fff", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }
};

export default Booking;
