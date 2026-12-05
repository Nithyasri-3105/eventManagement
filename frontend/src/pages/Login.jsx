import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";
import { jwtDecode } from "jwt-decode";

function Login() {

    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    function handlechange(e) {
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/api/auth/login", logindata);

            if (response.data.success === true) {

                localStorage.setItem("token", response.data.token);

                const decode = jwtDecode(response.data.token);

                console.log(decode);

                if (decode.role === "admin") {
                    alert("Login successful");

                    navigate("/admin/dashboard", {
                        state: response.data.user
                    });
                }
                else if (decode.role === "student") {
                    alert("Login successful");

                    navigate("/student/dashboard", {
                        state: response.data.user
                    });
                }
            }
        }
        catch (error) {
            console.log(error);
            console.log(error.response?.data);
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit}>

                <h1>Login</h1>

                <label htmlFor="email">Email :</label>

                <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    name="email"
                    onChange={handlechange}
                    required
                />

                <br />

                <label htmlFor="password">Password :</label>

                <input
                    type="password"
                    id="password"
                    placeholder="Enter your password"
                    name="password"
                    onChange={handlechange}
                    required
                />

                <br />

                <button type="submit">Submit</button>

            </form>
        </>
    );
}

export default Login;
