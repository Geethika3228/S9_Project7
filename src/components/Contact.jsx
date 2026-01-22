import React from "react";
import { Link } from "react-router-dom";
import "../styles/contact.css";
import profilePic from "../assets/profile1.jpeg";

function Contact({ message }) {
  return (
    <div className="center">
      {/* Header Navigation */}
      <div className="header">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Contact Card */}
      <div className="contact-box">
        <img src={profilePic} alt="Geethika" className="contact-image" />
        <h2 className="contact-name">Geethika</h2>

        <p className="contact-info"><strong>Age:</strong> 17</p>
        <p className="contact-info"><strong>ID:</strong> 2500030117</p>
        <p className="contact-info"><strong>Branch:</strong> CSE</p>

        <p className="contact-info">
          <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/Geeths3228"
            target="_blank"
            rel="noopener noreferrer"
          >
            Geeths3228
          </a>
        </p>

        {/* Shared Message */}
        <p className="contact-info">
          <strong>Message:</strong>{" "}
          <span>{message || "Empty"}</span>
        </p>
      </div>
    </div>
  );
}

export default Contact;
