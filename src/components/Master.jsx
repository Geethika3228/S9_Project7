import { useState } from "react";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import "../styles/master.css";

export default function Master() {
  const [page, setPage] = useState("home");
  const [message, setMessage] = useState("");

  const renderPage = () => {
    if (page === "home") return <Home message={message} />;
    if (page === "about") return <About message={message} />;
    if (page === "contact") return <Contact message={message} />;
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <span onClick={() => setPage("home")}>Home</span>
        <span onClick={() => setPage("about")}>About</span>
        <span onClick={() => setPage("contact")}>Contact</span>
      </nav>

      {/* MAIN CARD */}
      <div className="container">
        <h2>Welcome to the Main Page 🚀</h2>

        <input
          type="text"
          placeholder="Enter your message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="buttons">
          <button onClick={() => setPage("home")}>Go to Home</button>
          <button onClick={() => setPage("about")}>Go to About</button>
          <button onClick={() => setPage("contact")}>Go to Contact</button>
        </div>

        <p className="owner">
          I'm belongs to — <span>{message || "Nothing yet"}</span>
        </p>
      </div>

      {/* PAGE CONTENT */}
      <div className="page">{renderPage()}</div>
    </>
  );
}

