import React, { useState } from "react";
import { Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [user, setUser] = useState(null); // will hold FB user data

  const handleFacebookLogin = () => {
    if (!window.FB) {
      alert("Facebook SDK not loaded yet. Refresh and try again.");
      return;
    }

    window.FB.login(
      function (response) {
        if (response.authResponse) {
          console.log("FB Login Success:", response);

          // Get basic user info from Facebook
          window.FB.api(
            "/me",
            { fields: "name,picture" },           // no email scope needed
            function (userData) {
              console.log("FB User Data:", userData);
              setUser(userData);                  // save user to state
            }
          );
        } else {
          console.log("User cancelled login or did not authorize.");
        }
      },
      { scope: "public_profile" }                 // only request public_profile
    );
  };

  // If user is logged in with Facebook, show the "home page"
  if (user) {
    return (
      <div className="container py-4">
        <Card>
          <Card.Header>
            <h1>My React App</h1>
          </Card.Header>
          <Card.Body>
            <h3 style={{ color: "green" }}>
              Welcome back {user.name}!
            </h3>
            <p>This is the home page of the app.</p>
          </Card.Body>
        </Card>
      </div>
    );
  }

  // Otherwise show the login page with form + FB button
  return (
    <div className="container py-4">
      <Card>
        <Card.Header>
          <h1>My React App</h1>
        </Card.Header>

        <Card.Body>
          <h3>Please login using one of the following:</h3>

          <div className="row mt-4 mb-4">
            {/* Left side: normal login form */}
            <div className="col-md-4">
              <LoginForm />
            </div>
          </div>

          {/* Bottom Facebook Login button */}
          <button
            className="btn btn-primary w-100 py-3"
            onClick={handleFacebookLogin}
          >
            <strong className="me-2">f</strong> LOGIN WITH FACEBOOK
          </button>
        </Card.Body>
      </Card>
    </div>
  );
}

function LoginForm() {
  return (
    <form className="border p-3 bg-white">
      <div className="mb-3">
        <label className="form-label">Name:</label>
        <input
          type="text"
          name="name"
          className="form-control"
          placeholder="Your name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email:</label>
        <input
          type="email"
          name="email"
          className="form-control"
          placeholder="Your Email"
        />
      </div>

      <button type="submit" className="btn btn-success">
        Login
      </button>
    </form>
  );
}

export default App;
