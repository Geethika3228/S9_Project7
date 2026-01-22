import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Master from "./components/Master";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  const [message, setMessage] = useState("");

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Master message={message} setMessage={setMessage} />}
        />
        <Route path="/home" element={<Home message={message} />} />
        <Route path="/about" element={<About message={message} />} />
        <Route path="/contact" element={<Contact message={message} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
