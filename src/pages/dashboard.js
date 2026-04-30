import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="container mt-4">
            <h3>Dashboard</h3>

            <button className="btn btn-danger" onClick={logout}>
                Logout
            </button>
        </div>
    );
}

export default Dashboard;