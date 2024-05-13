import React from "react";
import "../styles/About.css"; // Import your CSS file
import Background from "../assets/bg.jpg";

function AboutPage() {
  return (
    <div
      className="about-container"
      style={{ backgroundImage: `url(${Background})` }}>
      <div className="container mt-5">
        <div id="header"></div>

        <div className="custom-card">
          <div className="card-body">
            <h1 className="text-center">About Us</h1>
          </div>
        </div>

        <div className="row">
          <div className="col-md-4">
            <div className="custom-card">
              <div className="card-body">
                <h2>History</h2>
                <p>
                  Porsche, a German automobile manufacturer specializing in
                  high-performance sports cars, SUVs, and sedans, was founded in
                  1931 by Ferdinand Porsche. The company's headquarters are
                  located in Stuttgart, Germany.
                </p>
                <p>
                  Since its inception, Porsche has built a reputation for
                  engineering excellence and innovative design. One of its most
                  iconic creations is the Porsche 911, which first debuted in
                  1963 and remains a symbol of the brand's heritage.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="custom-card">
              <div className="card-body">
                <h2>Mission</h2>
                <p>
                  Porsche's mission is to create exceptional sports cars that
                  offer an unparalleled driving experience. The company is
                  committed to pushing the boundaries of performance, design,
                  and technology while maintaining a dedication to quality and
                  craftsmanship.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="custom-card">
              <div className="card-body">
                <h2>Notable Achievements</h2>
                <ul>
                  <li>
                    Winning the 24 Hours of Le Mans, one of the world's most
                    prestigious endurance races, multiple times.
                  </li>
                  <li>
                    Introducing the Porsche 356 in 1948, the company's first
                    production automobile and the beginning of its legacy in the
                    automotive industry.
                  </li>
                  <li>
                    Continuously refining and improving the Porsche 911, which
                    has become one of the most iconic and enduring sports cars
                    of all time.
                  </li>
                  <li>
                    Expanding its lineup to include SUVs like the Porsche
                    Cayenne and electric vehicles like the Porsche Taycan,
                    demonstrating a commitment to innovation and sustainability.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
