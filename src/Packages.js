import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Packages.css";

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
      "Evening Campfire",
      "Complimentary Refreshment",
    ],
  },
  {
    name: "HONEYMOON SPECIAL",
    price: 20000,
    features: [
      "5 Nights Luxury Resort Stay",
      "Candle Light Dinner",
      "Customized Love Notes",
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
  const [backendPackages, setBackendPackages] = useState([]);

  useEffect(() => {
    // Fetch packages from backend
    axios
      .get("http://localhost:8081/api/packages")
      .then((res) => setBackendPackages(res.data))
      .catch((err) => console.error("Failed to fetch packages", err));
  }, []);

  // Merge hardcoded packages + backend packages
  const allPackages = [...packages, ...backendPackages];

  return (
    <div className="packages-container">
      <h1 className="packages-title">OUR TRAVEL PACKAGES</h1>

      <div className="packages-grid">
        {allPackages.map((pkg, index) => (
          <div className="package-card" key={pkg.id || pkg.name || index}>
            <h3 className="package-name">{pkg.name}</h3>

            <p className="package-subtitle"><b>This Package Includes:</b></p>

            <ul className="package-features">
              {pkg.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

            <p className="package-price">₹{pkg.price.toLocaleString("en-IN")}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Packages;
