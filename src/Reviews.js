function Reviews() {
  const reviews = [
    {
      name: "Sri",
      text: "Solo trip arrangements were excellent. Felt very safe and comfortable. ",
      rating: 5,
    },
    {
      name: "Abi",
      text: "Went on a friends trip, budget-friendly and well organized. Loved it!",
      rating: 4,
    },
    {
      name: "Aswini",
      text: "My honeymoon trip was unforgettable! The team handled everything perfectly.",
      rating: 5,
    },
    {
      name: "Kaavia",
      text: "Family vacation was smooth. Hotels and travel were top notch.",
      rating: 4,
    },
    {
      name: "Gayathri",
      text: "Great support team, they made my holiday stress-free!",
      rating: 5,
    },
    {
      name: "surya",
      text: "Best travel organiser I’ve used. Support team was available 24/7.",
      rating: 5,
    },
    {
      name: "Dhanush",
      text: "Friends trip was fun, but the cab service could be improved a little.",
      rating: 3,
    },
    {
      name: "Dharini",
      text: "Solo backpacking tour arranged really well. Loved the local guide!",
      rating: 4,
    },
    {
      name: "Karthicks",
      text: "Family trip was stress-free. Kids enjoyed the activities a lot.",
      rating: 5,
    },
    {
      name: "Varsha",
      text: "Honeymoon package was dreamy! Candlelight dinner and resort stay were perfect..",
      rating: 5,
    },
  ];

  return (
    <div style={{ padding: "40px", textAlign: "center", backgroundColor: "#f9f9f9" }}>
      <h2 style={{ marginBottom: "30px", fontSize: "28px", color: "#333" }}>
          WHAT OUR TRAVELER SAYS
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)", 
          gap: "20px",
          maxWidth: "1600px",
          margin: "auto",
        }}
      >
        {reviews.map((review, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "20px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              backgroundColor: "white",
              transition: "transform 0.3s",
            }}
          >
            <h4 style={{ marginBottom: "10px", color: "#2c3e50" }}>{review.name}</h4>
            <p style={{ fontSize: "14px", color: "#555", marginBottom: "10px" }}>
              {review.text}
            </p>
            <p style={{ color: "#f39c12", fontSize: "18px" }}>
              {"⭐".repeat(review.rating)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reviews;