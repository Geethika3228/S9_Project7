import { Link } from "react-router-dom";
import "../styles/home.css";

function About({ message }) {
  return (
    <div className="center">
      <div className="header">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <h1>This is About Page</h1>

      <p>
        Shared Message 👉{" "}
        <strong>{message || "Nothing yet"}</strong>
      </p>
    </div>
  );
}

export default About;
