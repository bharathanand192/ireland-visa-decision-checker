import { ShieldCheck } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <ShieldCheck size={30} />
        <span>
          Visa<span className="green">Track</span>
        </span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#checker">Check Status</a>
        <a href="#statistics">Statistics</a>
      </div>

      <a href="#checker" className="nav-button">
        Check Visa
      </a>
    </nav>
  );
}

export default Navbar;