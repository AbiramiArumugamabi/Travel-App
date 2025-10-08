import { useNavigate } from "react-router-dom";

function Booking() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/booking/success");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f0e6f7",
        padding: "20px",
      }}
    >
      <div
        style={{
          width:"600px",
          padding: "35px",
          borderRadius: "30px",
          boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
          backgroundColor: "#fff",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#0d0d0eff", marginBottom: "5px" }}>
          Book Now
        </h1>
        <h3 style={{ textAlign: "center", marginBottom: "25px", color: "#555" }}>
          Reserve Your Slot
        </h3>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>
              Name
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter your name"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "10px",
              }}
            />
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "10px",
              }}
            />
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>
              Date OF Travel
            </label>
            <input
              type="date OF Travel"
              name="date"
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "10px",
              }}
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>
               Travel Destination
            </label>
            <select
              name="Travel Destination"
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "10px",
                backgroundColor: "#fafafa",
              }}
            >
              <option value="">Select your place</option>
              <option value="Paris">Paris</option>
              <option value="New york">New york</option>
              <option value="Bali">Bali</option>
              <option value="Chinna">Chinna</option>
              <option value="Kashmir">kashmir</option>
              <option value="Kerala">Kerala</option>
              <option value="Agra">Agra</option>
              <option value="Goa">Goa</option>
              <option value="Ladakh">Ladakh</option>
              <option value="Ooty">Ooty</option>
              <option value="Darjeeling">Darjeeling</option>
              <option value="Malaysia">Malaysia</option>
              <option value="Maldives">Maldives</option>
              <option value="Tokyo">Tokyo</option>
              <option value="Thailand">Himachal pradesh</option>
            </select>
          </div>

           <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>
              No.of.People
            </label>
            <input
              type="No. of.People"
              name="email"
              v
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "10px",
              }}
            />
          </div>

           <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>
              Vacation Type
            </label>
            <select>
            <input 
              type=" Vacation Type"
              name="Vacation Type"
              required
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "10px",
              }}
            />
              <option value="">Vacation Type</option>
              <option value="Family Trip">Family Trip</option>
              <option value="Friends Trip">Family Trip</option>
              <option value="Honeymoon">Honeymoon</option>
              <option value="Corporate">Corporate</option>
              </select>
          </div>



          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#070607ff",
              color: "#fff",
              fontSize: "16px",
              fontWeight: "bold",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              transition: "background-color 0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#732d91")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#8e44ad")}
          >
            Book Now
          </button>  
        </form>
      </div>
    </div>
  );
}

export default Booking;