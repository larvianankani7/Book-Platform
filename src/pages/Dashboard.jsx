import { useEffect, useState } from "react";
import { getAllBooks } from "../services/bookService";;
import { searchBooks } from "../services/bookService";
import {getBooksByGenre} from "../services/bookService";
import {addToWishlist, getWishlist} from "../services/bookService";
import { saveProgress, getMyProgress} from "../services/bookService";
import {getProfile} from "../services/userService";
import { Link } from "react-router-dom"
function Dashboard() {

    const [books, setBooks] = useState([]);
    const [bookCount, setBookCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [readCount, setReadCount] = useState(0);
    const [username, setUsername] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const handleProgress = async (bookId) => {
        const progress =
            prompt(
                "Enter Progress %"
            );
        try {
            const message =
                await saveProgress(
                    bookId,
                    Number(progress)
                );
            alert(message);
        } catch(error) {
            console.error(error);
        }
    };
    const handleWishlist = async (bookId) => {
        try {
            const message =
                await addToWishlist(bookId);
            alert(message);
        } catch(error) {
            console.error(error);
        }
    };
    const handleSearch = async () => {
        try {
            const data =
                await searchBooks(
                    searchTerm
                );
            setBooks(data);
        } catch(error) {
            console.error(error);
        }
    };
    const handleGenreFilter =
        async (genre) => {
            try {
                const data =
                    await getBooksByGenre(
                        genre
                    );
                setBooks(data);
            } catch(error) {
                console.error(error);
            }
        };
    const fetchBooks = async () => {

        try {

            const data =
                await getAllBooks();
            setBooks(data);

            setBookCount(
                data.length
            );

        } catch(error) {

            console.error(error);
        }
    };
    const fetchProfile =
    async () => {

    try {

        const user =
            await getProfile();

        setUsername(
            user.username
        );

    } catch(error) {

        console.error(error);
    }
};
const fetchWishlist =
    async () => {

    try {

        const data =
            await getWishlist();

        setWishlistCount(
            data.length
        );

    } catch(error) {

        console.error(error);
    }
};
const fetchProgress =
    async () => {

    try {

        const data =
            await getMyProgress();

        setReadCount(
            data.length
        );

    } catch(error) {

        console.error(error);
    }
};
    useEffect(() => {

        fetchBooks();
        fetchWishlist();
        fetchProgress();
        fetchProfile();

    }, []);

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
            Dashboard
        </h1>

        <p
            className="
                text-slate-400
                mb-8
            "
        >
            Discover and manage your books
        </p>

        <div
            className="
                flex
                gap-3
                mb-6
            "
        >

            <input

                type="text"

                placeholder="Search books..."

                value={searchTerm}

                onChange={(e) =>
                    setSearchTerm(
                        e.target.value
                    )
                }

                className="
                    bg-slate-900
                    border
                    border-slate-800
                    px-4
                    py-2
                    rounded-lg
                    flex-1
                    outline-none
                "
            />

            <button

                onClick={handleSearch}

                className="
                    bg-purple-400
                    hover:bg-purple-300
                    text-slate-950
                    font-semibold
                    px-5
                    py-2
                    rounded-lg
                    transition
                "
            >
                Search
            </button>

        </div>

        <div
            className="
                flex
                gap-3
                mb-8
            "
        >

            <button

                onClick={() =>
                    handleGenreFilter(
                        "Fantasy"
                    )
                }

                className="
                    bg-slate-900
                    border
                    border-slate-800
                    px-4
                    py-2
                    rounded-lg
                    hover:border-purple-300
                "
            >
                Fantasy
            </button>

            <button

                onClick={() =>
                    handleGenreFilter(
                        "Self Help"
                    )
                }

                className="
                    bg-slate-900
                    border
                    border-slate-800
                    px-4
                    py-2
                    rounded-lg
                    hover:border-purple-300
                "
            >
                Self Help
            </button>

            <button

                onClick={fetchBooks}

                className="
                    bg-slate-900
                    border
                    border-slate-800
                    px-4
                    py-2
                    rounded-lg
                    hover:border-purple-300
                "
            >
                All Books
            </button>

        </div>
        <div
    className="
        bg-slate-900
        rounded-2xl
        p-6
        mb-8
    "
>

    <h1
        className="
            text-4xl
            font-bold
            mb-6
        "
    >
        Welcome {username} 👋
    </h1>

    <div
        className="
            grid
            grid-cols-3
            gap-4
        "
    >

        <div
            className="
                bg-slate-800
                p-4
                rounded-xl
            "
        >
            <p>Books Available</p>

            <h2
                className="
                    text-3xl
                    font-bold
                "
            >
                {bookCount}
            </h2>
        </div>

        <div
            className="
                bg-slate-800
                p-4
                rounded-xl
            "
        >
            <p>Wishlist</p>

            <h2
                className="
                    text-3xl
                    font-bold
                "
            >
                {wishlistCount}
            </h2>
        </div>

        <div
            className="
                bg-slate-800
                p-4
                rounded-xl
            "
        >
            <p>Books Read</p>

            <h2
                className="
                    text-3xl
                    font-bold
                "
            >
                {readCount}
            </h2>
        </div>

    </div>

</div>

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
                            mb-4
                        "
                    >
                        {book.author}
                    </p>

                    <div
                        className="
                            flex
                            gap-3
                        "
                    >

                        <button

                            onClick={() =>
                                handleWishlist(
                                    book.id
                                )
                            }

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
                        >
                            Wishlist
                        </button>

                        <button

                            onClick={() =>
                                handleProgress(
                                    book.id
                                )
                            }

                            className="
                                bg-slate-800
                                hover:bg-slate-700
                                px-4
                                py-2
                                rounded-lg
                                transition
                            "
                        >
                            Progress
                        </button>
                        <Link to={`/books/${book.id}`}
                            className="
                                bg-slate-500
                                hover:bg-slate-700
                                px-4
                                py-2
                                rounded-lg
                                transition
                            "
                        
                        >
                            Read Book
                        </Link>

                    </div>

                </div>

            ))}

        </div>

    </div>
);
}
export default Dashboard;
