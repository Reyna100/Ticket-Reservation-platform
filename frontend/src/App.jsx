import {
  BrowserRouter,
  Routes,
  Route,
  NavLink
} from "react-router-dom";

import BookTicket from "./BookTicket";
import MyBookings from "./MyBookings";
import TravelHistory from "./TravelHistory";

function App() {
  return (
    <BrowserRouter>
      <div className="navbar">
        <h2 className="brand-title">
          Ticket Reservation
        </h2>

        <div className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            Book Ticket
          </NavLink>
          <NavLink
            to="/bookings"
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            My Bookings
          </NavLink>
          <NavLink
            to="/history"
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            Travel History
          </NavLink>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<BookTicket />} />
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/history" element={<TravelHistory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;