import { Link } from "react-router-dom";

function Navbar() {

    return (

        <nav
            className="
                bg-slate-900
                border-b
                border-slate-800
                px-8
                py-4
                flex
                justify-between
                items-center
                sticky
                top-0
                z-50
                shadow-lg
            "
        >

            <div
                className="
                    text-2xl
                    font-bold
                   text-purple-300
                "
            >
                📚 Book Platform
            </div>

            <div
                className="
                    flex
                    gap-6
                    items-center
                    text-slate-300
                "
            >

                <Link
                    to="/dashboard"
                    className="
                        hover:text-violet-400
                        transition
                    "
                >
                    Dashboard
                </Link>

                <Link
                    to="/my-books"
                    className="
                        hover:text-violet-400
                        transition
                    "
                >
                    My Books
                </Link>

                <Link
                    to="/wishlist"
                    className="
                        hover:text-violet-400
                        transition
                    "
                >
                    Wishlist
                </Link>

                <Link
                    to="/my-progress"
                    className="
                        hover:text-violet-400
                        transition
                    "
                >
                    Progress
                </Link>

                <Link
                    to="/recommended-books"
                    className="
                        hover:text-violet-400
                        transition
                    "
                >
                    Recommended
                </Link>

                <Link
                    to="/profile"
                    className="
                        hover:text-violet-400
                        transition
                    "
                >
                    Profile
                </Link>

                <Link
                    to="/upload-book"
                    className="
                        hover:text-violet-400
                        transition
                    "
                >
                    Upload
                </Link>

                <Link
                    to="/admin"
                    className="
                        hover:text-violet-400
                        transition
                    "
                >
                    Admin
                </Link>

                <button

                    className="
                    bg-purple-400
                    hover:bg-purple-300
                    text-slate-950
                    font-semibold
                        px-4
                        py-2
                        rounded-lg
                        transition
                    "

                    onClick={() => {

                        localStorage.removeItem(
                            "token"
                        );

                        window.location.href =
                            "/login";
                    }}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;