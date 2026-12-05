
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../components/FormSchema/registerSchema";

function Register() {

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerSchema)
    });

    const onSubmit = (data) => {
        console.log(data);
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>

                <label htmlFor="name">Name:</label>
                <input type="text" placeholder="Enter your name" {...register("name")} />
                <p>{errors.name?.message}</p>
                <br />

                <label htmlFor="email">Email:</label>
                <input type="email" placeholder="Enter your email" {...register("email")} />
                <p>{errors.email?.message}</p>
                <br />

                <label htmlFor="age">Age:</label>
                <input type="number" placeholder="Enter your age" {...register("age")} />
                <p>{errors.age?.message}</p>
                <br />

                <label htmlFor="password">Password:</label>
                <input type="password" placeholder="Enter your password" {...register("password")} />
                <p>{errors.password?.message}</p>
                <br />

                <button type="submit">Register</button>

            </form>
        </div>
    );
}

export default Register;
