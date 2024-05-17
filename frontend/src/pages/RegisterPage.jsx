import React, { useState } from "react";

function RegisterPage() {
  const [name, setname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfBirth, setdateOfBirth] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          dateOfBirth,
          address,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to register");
      }

      // Redirect to login page after successful registration
      window.location.href = "/login";
    } catch (error) {
      console.error("Registration error:", error);
      // Handle registration error, show error message to user, etc.
    }
  };

  const handleLoginClick = () => {
    window.location.href = "/login";
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card" style={{ width: "600px" }}>
            <div className="card-body">
              <h5 className="card-title">Register</h5>
              <form id="registrationForm" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="exampleInputname" className="form-label">
                    name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="exampleInputname"
                    placeholder="name"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="exampleInputEmail1" className="form-label">
                    Email address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="exampleInputPassword1" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    id="exampleInputPassword1"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="exampleInputdateOfBirth"
                    className="form-label">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    id="exampleInputdateOfBirth"
                    value={dateOfBirth}
                    onChange={(e) => setdateOfBirth(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="exampleInputAddress" className="form-label">
                    Address
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="exampleInputAddress"
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Register
                </button>
              </form>
              <div className="login-link mt-3">
                <p className="mb-0">
                  Already have an account?{" "}
                  <a
                    onClick={handleLoginClick}
                    style={{ color: "blue", cursor: "pointer" }}>
                    Log in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
