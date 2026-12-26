import { Link } from "react-router-dom";
import React from "react";

function Home() {
  return (
    <>
      <div className="hero text-center">
        <h1>Food Donation & Distribution System</h1>

        <p className="mt-3">
          Connecting Donors, Volunteers and Beneficiaries to reduce food waste.
        </p>

        <div className="mt-4">
          <Link to="/login" className="btn btn-light btn-lg me-3">
            Login
          </Link>

          <Link to="/register" className="btn btn-warning btn-lg">
            Register
          </Link>
        </div>
      </div>

      <div className="container mt-5">

        <div className="row">

          <div className="col-md-4">

            <div className="card shadow text-center p-4">

              <h3>🍱 Donate Food</h3>

              <p>
                Donate surplus food to help people in need.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow text-center p-4">

              <h3>🤝 Volunteer</h3>

              <p>
                Deliver food from donors to beneficiaries.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow text-center p-4">

              <h3>❤️ Request Food</h3>

              <p>
                Request food assistance easily through the portal.
              </p>

            </div>

          </div>

        </div>

      </div>

      <footer className="footer mt-5">
        <p>© 2026 Food Donation & Distribution System</p>
      </footer>
    </>
  );
}

export default Home;