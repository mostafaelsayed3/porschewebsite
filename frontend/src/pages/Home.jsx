import React from "react";
import "./Home.css";

function Home() {
  const handleLoginClick = () => {
    window.location.href = "/login";
  };

  return (
    <div className="home-container">
      <div className="background-video"></div>
      {/* Add other content or components here */}
    </div>
  );
}

export default Home;
