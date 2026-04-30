import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    💧 Pamsimas
                </Link>

                <div>
                    {token ? (
                        <>
                            <Link className="btn btn-light me-2" to="/">
                                Pelanggan
                            </Link>
                            <Link className="btn btn-light me-2" to="/meter">
                                Meter
                            </Link>
                            <Link className="btn btn-light me-2" to="/tagihan">
                                Tagihan
                            </Link>
                            <Link className="btn btn-light me-2" to="/kas">
                                Kas
                            </Link>

                            {/* 🔴 LOGOUT */}
                            <button
                                className="btn btn-danger"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        /* 🟢 LOGIN */
                        <Link className="btn btn-success" to="/login">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;