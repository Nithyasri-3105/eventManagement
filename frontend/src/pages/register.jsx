import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../components/FormSchema/registerSchema";
import API from "../components/api";

function Register() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(registerSchema)
    });

    const onSubmit1 = async (data) => {
        console.log(data);

        try {
            const response = await API.post("/api/auth/register", data);

            if (response.data.success === true) {
                alert("Register success");
                navigate("/login");
            }
        }
       catch (error) {
  
    console.log(error.response.data);
}
    };

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit1)}>
                <h1>Register</h1>

                <label htmlFor="name">Name :</label>
                <input type="text" placeholder="Enter your name" id="name" {...register("name")} />
                <p>{errors.name?.message}</p>
                <br />

                <label htmlFor="email">Email :</label>
                <input type="email" placeholder="Enter your email" id="email" {...register("email")} />
                <p>{errors.email?.message}</p>
                <br />

                <label htmlFor="password">Password :</label>
                <input type="password" placeholder="Enter your password" id="password" {...register("password")} />
                <p>{errors.password?.message}</p>
                <br />

                <label htmlFor="age">Age :</label>
                <input type="number" placeholder="Enter your age" id="age" {...register("age")} />
                <p>{errors.age?.message}</p>
                <br />

                <button type="submit">Submit</button>
            </form>
        </>
    );
}

export default Register;