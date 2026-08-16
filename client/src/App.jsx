import { useState } from "react";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Insurance from "./pages/Insurance";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      return JSON.parse(savedUser);
    }

    return null;
  });

  const [currentPage, setCurrentPage] = useState("home");

  const handleLoginSuccess = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    setCurrentPage("home");
  };

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    }

    localStorage.removeItem("user");
    setUser(null);
    setCurrentPage("home");
  };

  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  if (currentPage === "booking") {
    return (
      <Booking
        user={user}
        onBackHome={() => setCurrentPage("home")}
      />
    );
  }

  if (currentPage === "insurance") {
    return (
      <Insurance
        user={user}
        onBackHome={() => setCurrentPage("home")}
      />
    );
  }

  return (
    <Home
      user={user}
      onLogout={handleLogout}
      onOpenBooking={() => setCurrentPage("booking")}
      onOpenInsurance={() => setCurrentPage("insurance")}
    />
  );
}

export default App;