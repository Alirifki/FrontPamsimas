import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/login", form);

            localStorage.setItem("token", res.data.token);

            alert("Login berhasil");
            navigate("/dashboard");

        } catch (err) {
            alert(err.response?.data?.message || "Login gagal");
        }
    };

    return (
        <div className="container mt-5">
            <h3>Login</h3>
            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    className="form-control mb-2"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="form-control mb-2"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                />

                <button className="btn btn-primary">Login</button>
            </form>
        </div>
    );
}

export default Login;