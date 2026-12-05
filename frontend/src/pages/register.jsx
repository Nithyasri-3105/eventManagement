
import { useState } from "react";

function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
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

                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    placeholder="enter your name"
                    id="name"
                    onChange={handleChange}
                />
                <br />

                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    placeholder="enter your email"
                    id="email"
                    onChange={handleChange}
                />
                <br />

                <label htmlFor="age">Age:</label>
                <input
                    type="number"
                    placeholder="enter your age"
                    id="age"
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

                <button type="submit">Register</button>

            </form>
        </div>
    );
}

export default Register;
