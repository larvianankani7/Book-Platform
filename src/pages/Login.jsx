import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:8080/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem("token",response.data.token);
            console.log("TOKEN SAVED:",response.data.token);
            navigate("/dashboard");

        } catch (error) {

            console.error(error);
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
                    mb-2
                    text-center
                "
            >
                Book Platform 📚
            </h1>

            <p
                className="
                    text-slate-400
                    text-center
                    mb-8
                "
            >
                Login to continue reading
            </p>

            <form
                onSubmit={handleLogin}
                className="
                    flex
                    flex-col
                    gap-4
                "
            >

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
                        text-white
                        p-3
                        rounded-lg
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
                        text-white
                        p-3
                        rounded-lg
                    "
                />

                <button

                    type="submit"

                    className="
                        bg-purple-400
                        hover:bg-purple-300
                        text-slate-950
                        font-bold
                        py-3
                        rounded-lg
                        transition
                    "
                >
                    Login
                </button>
                <p
    className="
        text-center
        text-slate-400
        mt-4
    "
>
    New here?

    <Link

        to="/register"

        className="
            text-purple-300
            ml-2
            hover:text-purple-200
            font-semibold
        "
    >
        Create Account
    </Link>

</p>

            </form>

        </div>

    </div>
);
}

export default Login;