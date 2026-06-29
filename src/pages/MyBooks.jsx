import { useEffect, useState } from "react";
import { getMyBooks, deleteBook } from "../services/bookService";
import { useNavigate, Link } from "react-router-dom";

function MyBooks() {
    const [books, setBooks] = useState([]);
    const navigate = useNavigate();
    const fetchMyBooks = async () => {
        try {
            const data =
                await getMyBooks();
                
            setBooks(data);
        } catch(error) {
            console.error(error);
        }
    };
    useEffect(() => {
        fetchMyBooks();
    }, []);
    const handleDelete = async (id) => {
        try {
            await deleteBook(id);
            alert("Book Deleted");
            fetchMyBooks();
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
            My Books
        </h1>

        <p
            className="
                text-slate-400
                mb-8
            "
        >
            Books you have uploaded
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
                    No Books Found
                </h2>

                <p
                    className="
                        text-slate-400
                    "
                >
                    Upload your first book to see it here.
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
        flex
        items-center
        justify-center
        text-slate-500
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
                rounded-lg
            "
        />

    ) : (

        <span>No Cover</span>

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
                                mb-4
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

                        <div
    className="
        flex
        gap-3
    "
>

    <button

    onClick={() =>
        navigate(
            `/edit-book/${book.id}`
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
    Edit
</button>

    <button

        onClick={() =>
            handleDelete(
                book.id
            )
        }

        className="
            bg-red-500
            hover:bg-red-400
            text-white
            font-semibold
            px-4
            py-2
            rounded-lg
            transition
        "
    >
        Delete
    </button>
    <Link to={`/books/${book.id}`}
    className="
            bg-green-700
            hover:bg-green-500
            text-white
            font-semibold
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

        )}

    </div>
);
}
export default MyBooks;
