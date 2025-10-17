import React, { useState } from "react";

function ClickEvent() {
  const [message, setMessage] = useState("Please click the button!");

  const handleClick = () => {
    setMessage("Button Clicked! 🎉");
    alert("You clicked the button!");
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2>Event Handling Example</h2>
      <p
        style={{
          fontSize: "18px",
          color: "#333",
          marginBottom: "20px",
        }}
      >
        {message}
      </p>

      <button
        onClick={handleClick}
        style={{
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          padding: "12px 24px",
          fontSize: "16px",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "0.3s",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
      >
        Click Me
      </button>
    </div>
  );
}

export default ClickEvent;
