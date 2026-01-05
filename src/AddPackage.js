import React, { useState, useEffect } from "react";
import axios from "axios";

function AddPackage() {
  const [packages, setPackages] = useState([]); // all backend packages
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [features, setFeatures] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingPackage, setEditingPackage] = useState(null); // package being edited

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = () => {
    axios
      .get("http://localhost:8081/api/packages")
      .then((res) => setPackages(res.data))
      .catch((err) => console.error("Failed to fetch packages", err));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const pkgData = {
      name,
      price: Number(price),
      features: features.split(",").map((f) => f.trim()),
    };

    try {
      if (editingPackage) {
        // Edit existing package
        await axios.put(
          `http://localhost:8081/api/packages/${editingPackage.id}`,
          pkgData
        );
        setEditingPackage(null);
      } else {
        // Add new package
        await axios.post("http://localhost:8081/api/packages", pkgData);
      }

      // Reset form
      setName("");
      setPrice("");
      setFeatures("");

      // Refresh package list
      fetchPackages();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "❌ Failed to save package. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (pkg) => {
    setEditingPackage(pkg);
    setName(pkg.name);
    setPrice(pkg.price);
    setFeatures(pkg.features.join(", "));
    window.scrollTo(0, 0); // scroll to form
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this package?")) {
      axios
        .delete(`http://localhost:8081/api/packages/${id}`)
        .then(() => fetchPackages())
        .catch((err) => console.error("Delete failed", err));
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>{editingPackage ? "Edit Package" : "Add New Package"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Package Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Features (comma separated)"
          value={features}
          onChange={(e) => setFeatures(e.target.value)}
          required
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          {loading ? (editingPackage ? "Updating..." : "Adding...") : editingPackage ? "Update Package" : "Add Package"}
        </button>
      </form>

      {/* Backend Packages List */}
      <h3>Existing Packages</h3>
      {packages.length === 0 && <p>No packages found.</p>}
      {packages.map((pkg) => (
        <div
          key={pkg.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "5px",
          }}
        >
          <h4>{pkg.name}</h4>
          <p>Price: ₹{pkg.price.toLocaleString("en-IN")}</p>
          <ul>
            {pkg.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
          <button
            onClick={() => handleEdit(pkg)}
            style={{ marginRight: "10px", padding: "5px 10px" }}
          >
            Edit
          </button>
          <button
            onClick={() => handleDelete(pkg.id)}
            style={{ padding: "5px 10px", backgroundColor: "red", color: "#fff" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default AddPackage;
