import {
    useEffect,
    useState
} from "react";
import { Link } from "react-router-dom"
import {
    getWishlist,
    removeFromWishlist
}
from "../services/bookService";

function Wishlist() {

    const [books, setBooks] =
        useState([]);

    const fetchWishlist =
        async () => {

        try {

            const data =
                await getWishlist();

            setBooks(data);

        } catch(error) {

            console.error(error);
        }
    };

    useEffect(() => {

        fetchWishlist();

    }, []);

    const handleRemove =
        async (id) => {

        try {

            await removeFromWishlist(id);

            fetchWishlist();

        } catch(error) {

            console.error(error);
        }
    };

    return (

    <div
        className="
            min-h-screen
            bg-slate-950
            text-white
            p-8
        "
    >

        <h1
            className="
                text-4xl
                font-bold
                mb-2
            "
        >
            My Wishlist ❤️
        </h1>

        <p
            className="
                text-slate-400
                mb-8
            "
        >
            Books you want to read later
        </p>

        {books.length === 0 ? (

            <div
                className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-xl
                    p-8
                    text-center
                "
            >

                <h2
                    className="
                        text-2xl
                        font-semibold
                        mb-2
                    "
                >
                    Wishlist Empty
                </h2>

                <p
                    className="
                        text-slate-400
                    "
                >
                    Add books from the dashboard to see them here.
                </p>

            </div>

        ) : (

            <div
                className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    lg:grid-cols-3
                    gap-6
                "
            >

                {books.map((book) => (

                    <div

                        key={book.id}

                        className="
                            bg-slate-900
                            border
                            border-slate-800
                            rounded-xl
                            p-5
                            shadow-lg
                        "
                    >

                        <div
                            className="
                                w-full
                                h-64
                                bg-slate-800
                                rounded-lg
                                mb-4
                                overflow-hidden
                            "
                        >

                            {book.coverImage ? (

                                <img

                                    src={`${import.meta.env.VITE_API_URL}${book.coverImage}`}

                                    alt={book.title}

                                    className="
                                        w-full
                                        h-full
                                        object-cover
                                    "
                                />

                            ) : (

                                <div
                                    className="
                                        h-full
                                        flex
                                        items-center
                                        justify-center
                                        text-slate-500
                                    "
                                >
                                    No Cover
                                </div>

                            )}

                        </div>

                        <h3
                            className="
                                text-xl
                                font-bold
                                mb-2
                            "
                        >
                            {book.title}
                        </h3>

                        <p
                            className="
                                text-slate-400
                                mb-2
                            "
                        >
                            {book.author}
                        </p>

                        <p
                            className="
                                text-purple-300
                                text-sm
                                mb-4
                            "
                        >
                            {book.genre}
                        </p>

                        <button

                            onClick={() =>
                                handleRemove(
                                    book.id
                                )
                            }

                            className="
                                bg-red-500
                                hover:bg-red-400
                                text-white
                                font-semibold
                                px-3
                                py-2
                                rounded-lg
                                transition
                            "
                        >
                            Remove
                        </button>
                        <Link to={`/books/${book.id}`}
                        className="
                                bg-green-700
                                hover:bg-green-600
                                text-white
                                font-semibold
                                px-3
                                py-2
                                rounded-lg
                                transition
                            "
                        >
                            Read Book
                        </Link>

                    </div>

                ))}

            </div>

        )}

    </div>
);
}

export default Wishlist;