import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <img
        src={require("../images/linkwdn.png")}
        alt="Home"
        className="logo"
      />

      {/* Search */}
      <input type="search" placeholder=" 🔍Search" />
      <img
        src={require("../images/search.png")}
        alt="Search"
        className="icon5"
      />

      {/* Links */}
      <ul className="nav-links">
        <li>
          <Link to="/" className="nav-item">
            <img src={require("../images/home.png")} alt="Home" className="icon" />
            <span className="nav-text">Home</span>
          </Link>
        </li>

        <li>
          <Link to="/network" className="nav-item">
            <img src={require("../images/network.png")} alt="Network" className="icon" />
            <span className="nav-text">Network</span>
          </Link>
        </li>

        <li>
          <Link to="/job" className="nav-item">
            <img src={require("../images/job.png")} alt="Jobs" className="icon" />
            <span className="nav-text">Jobs</span>
          </Link>
        </li>

        <li>
          <Link to="/message" className="nav-item">
            <img src={require("../images/message.png")} alt="Msg" className="icon" />
            <span className="nav-text">Messaging</span>
          </Link>
        </li>

        <li>
          <Link to="/notifi" className="nav-item">
            <img src={require("../images/notifi.png")} alt="Notification" className="icon" />
            <span className="nav-text">Notifications</span>
          </Link>
        </li>
      </ul>

      {/* Profile */}
      <Link to="/pro" className="profile">
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=48&auto=format&fit=crop&crop=faces"
          alt="avatar"
          className="w-10 h-10 rounded-full border border-white-800"
        />
        <h2 className="profile-text">Me</h2>
      </Link>
    </nav>
  );
};

export default Navbar;
