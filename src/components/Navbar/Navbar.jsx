import { Link } from "react-router-dom";
import "./styles.css";
import Logo from "../../assets/logo-luck.png";

export default function Navbar() {
  return (
    <nav className="navbar-container">
      <ul className="navbar-content">
        <img className="logo-nav" src={Logo} alt="Logo" />
        <div className="links-nav">
          <li className="navbar-item">
            <Link className="item-nav" to="/">
              Home
            </Link>
          </li>
          <li className="navbar-item">
            <Link className="item-nav" to="/dashboard">
              Dashboard
            </Link>
          </li>
        </div>
      </ul>
    </nav>
  );
}
