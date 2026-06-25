import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link } from "react-router-dom";
function Register() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleRegister = async () => {

    try {

        const userData = {
            username,
            email,
            password
        };

        const response =
            await registerUser(userData);

        console.log(response);

        alert("Registration Successful");

    } catch(error) {

        console.error(error);

        alert("Registration Failed");
    }
};

    return (

    <div
        className="
            min-h-screen
            bg-slate-950
            flex
            items-center
            justify-center
            p-6
        "
    >

        <div
            className="
                bg-slate-900
                border
                border-slate-800
                rounded-2xl
                p-10
                w-full
                max-w-md
                shadow-lg
            "
        >

            <h1
                className="
                    text-4xl
                    font-bold
                    text-white
                    text-center
                    mb-2
                "
            >
                Create Account 📚
            </h1>

            <p
                className="
                    text-slate-400
                    text-center
                    mb-8
                "
            >
                Join the Book Platform
            </p>

            <div
                className="
                    flex
                    flex-col
                    gap-4
                "
            >

                <input

                    type="text"

                    placeholder="Username"

                    value={username}

                    onChange={(e) =>
                        setUsername(
                            e.target.value
                        )
                    }

                    className="
                        bg-slate-800
                        p-3
                        rounded-lg
                        text-white
                    "
                />

                <input

                    type="email"

                    placeholder="Email"

                    value={email}

                    onChange={(e) =>
                        setEmail(
                            e.target.value
                        )
                    }

                    className="
                        bg-slate-800
                        p-3
                        rounded-lg
                        text-white
                    "
                />

                <input

                    type="password"

                    placeholder="Password"

                    value={password}

                    onChange={(e) =>
                        setPassword(
                            e.target.value
                        )
                    }

                    className="
                        bg-slate-800
                        p-3
                        rounded-lg
                        text-white
                    "
                />

                <button

                    onClick={
                        handleRegister
                    }

                    className="
                        bg-purple-400
                        hover:bg-purple-300
                        text-slate-950
                        font-bold
                        py-3
                        rounded-lg
                    "
                >
                    Register
                </button>

                <p
                    className="
                        text-center
                        text-slate-400
                    "
                >

                    Already have an account?

                    <Link

                        to="/login"

                        className="
                            text-purple-300
                            ml-2
                            font-semibold
                        "
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>

    </div>
);
}

export default Register;