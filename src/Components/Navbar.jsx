import { Link } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => (
  <nav className="navbar">
    <div className="navbar-container">
      <div className="navbar-brand">
        GMRIT
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/campus">Campus</Link></li>
        <li><Link to="/faculty">Faculty</Link></li>
        <li><Link to="/labs">Labs</Link></li>
      </ul>
    </div>
  </nav>
);

export default Navbar;
