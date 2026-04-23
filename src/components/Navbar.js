import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <span className="navbar-brand">PAMSIMAS</span>

        <div>
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/">Pelanggan</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/meter">Meter</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/tagihan">Tagihan</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/kas">Kas</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;