import './Packages.css';

const packages = [
  
  {
    name: "FRIENDS GETAWAY",
    price: 9000,
    features: [
      "4 Nights Premium Hotel Stay",
      "Adventure Sports (Rafting, Trekking, ATV Rides)",
      "Nightlife Experience",
      "Group Transfers",
      "Daily Breakfast",
      "Guided City Tour",
    ],
  },
  {
    name: "SOLO EXPLORER",
    price: 8000,
    features: [
      "3 Nights Budget/Hostel Stay",
      "Local Transfers",
      "Adventure Activities",
      "City Sightseeing",
      "Daily Breakfast",
      "24/7 Support",
      "Evening Compfire",
      "Complimentary Refreshment"

    ],
  },
  {
    name: "HONEYMOON SPECIAL",
    price: 20000,
    features: [
      "5 Nights Luxury Resort Stay",
      "Candle Light Dinner",
      "Customized love Notes",
      "Couple Spa Session",
      "Private Airport Transfers",
      "Island Hopping Tour",
      "Daily Breakfast & Dinner",
    ],
  },
  {
    name: "FAMILY HOLIDAY",
    price: 10000,
    features: [
      "5 Nights Comfortable Hotel Stay",
      "Theme Park / Zoo Tickets",
      "City Sightseeing Tour",
      "Meals Included (Breakfast & Dinner)",
      "Private Transfers",
      "24/7 Assistance",
    ],
  },
];

const Packages = () => {
  return (
    <div style={{ padding: "50px", textAlign: "center" , }}>
      <h1 style={{ color: "#050505ff" }}>OUR TRAVEL PACKAGES</h1>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          marginTop: "30px",
        }}
      >
        {packages.map((pkg) => (
          <div
            key={pkg.name}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              width: "280px",
              margin: "15px",
              padding: "20px",
              textAlign: "center",
              backgroundColor: "#032c441c",
              color: "#020202ff",
            }}
          >
            <h3 style={{ color: "#ff2407fd" }}>{pkg.name}</h3>
            <p><b>This Package Includes:</b></p>
            <ul style={{ textAlign: "left" }}>
              {pkg.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            <p style={{ fontSize: "18px", fontWeight: "bold", color: "#2d0dbdff " }}>
              Price: ₹{pkg.price.toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Packages;
