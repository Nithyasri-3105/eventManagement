
import { useState } from "react";

function Login() {

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>

                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    placeholder="enter your email"
                    id="email"
                    onChange={handleChange}
                />
                <br />

                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    placeholder="enter your password"
                    id="password"
                    onChange={handleChange}
                />
                <br />

                <button type="submit">Login</button>

            </form>
        </div>
    );
}

export default Login;
