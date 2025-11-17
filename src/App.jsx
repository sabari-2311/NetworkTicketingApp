import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RoutesConfig from "./routes";

function App() {
  const [user, setUser] = useState(null);

  // Load user info from session storage on reload
  useEffect(() => {
    const uStr = sessionStorage.getItem("user");
    if (uStr) setUser(JSON.parse(uStr));
  }, []);

  return (
    <>
      <Navbar user={user} setUser={setUser} />
      <main className="max-w-6xl mx-auto mt-6 mb-20 px-4">
        <RoutesConfig user={user} setUser={setUser} />
      </main>
      <Footer />
    </>
  );
}

export default App;
