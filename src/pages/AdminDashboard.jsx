import { useEffect, useState } from "react";
import {getAllBooks, adminDeleteBook} from "../services/bookService";
import {getAllUsers,deleteUser} from "../services/userService";
function AdminDashboard() {
    const [books, setBooks] = useState([]);
    const [users, setUsers] = useState([]);
    const handleDeleteUser = async (userId) => {
        try {
            await deleteUser(
                userId
            );
            alert("User Deleted");
            fetchUsers();
        } catch(error) {
            console.error(error);
        }
    };
    const fetchUsers = async () => {
        try {
            const data =
                await getAllUsers();
                console.log(data);
                console.log(typeof data);
            setUsers(data);
        } catch(error) {
            console.error(error);
        }
    };
    const handleDeleteBook = async (bookId) => {
        try {
            await adminDeleteBook(
                bookId
            );
            alert("Book Deleted");
            fetchBooks();
        } catch(error) {
            console.error(error);
        }
    };
    const fetchBooks = async () => {
        try {
            const data =
                await getAllBooks();
            setBooks(data);
        } catch(error) {
            console.error(error);
        }
    };
    useEffect(() => {
        fetchBooks();
        fetchUsers();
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
                mb-8
            "
        >
            Admin Dashboard ⚙️
        </h1>

        <div
            className="
                grid
                lg:grid-cols-2
                gap-8
            "
        >

            <div
                className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-2xl
                    p-6
                "
            >

                <h2
                    className="
                        text-2xl
                        font-bold
                        mb-6
                    "
                >
                    Manage Books 📚
                </h2>

                {books.map((book) => (

                    <div

                        key={book.id}

                        className="
                            bg-slate-800
                            rounded-xl
                            p-4
                            mb-4
                        "
                    >

                        <h3
                            className="
                                font-bold
                                text-lg
                            "
                        >
                            {book.title}
                        </h3>

                        <p
                            className="
                                text-slate-400
                                mb-3
                            "
                        >
                            {book.author}
                        </p>

                        <button

                            onClick={() =>
                                handleDeleteBook(
                                    book.id
                                )
                            }

                            className="
                                bg-red-500
                                hover:bg-red-400
                                px-4
                                py-2
                                rounded-lg
                                font-semibold
                            "
                        >
                            Delete Book
                        </button>

                    </div>

                ))}

            </div>

            <div
                className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-2xl
                    p-6
                "
            >

                <h2
                    className="
                        text-2xl
                        font-bold
                        mb-6
                    "
                >
                    Manage Users 👥
                </h2>

                {users.map((user) => (

                    <div

                        key={user.id}

                        className="
                            bg-slate-800
                            rounded-xl
                            p-4
                            mb-4
                        "
                    >

                        <h3
                            className="
                                font-bold
                            "
                        >
                            {user.username}
                        </h3>

                        <p
                            className="
                                text-slate-400
                            "
                        >
                            {user.email}
                        </p>

                        <p
                            className="
                                text-purple-300
                                mb-3
                            "
                        >
                            {user.role}
                        </p>

                        <button

                            onClick={() =>
                                handleDeleteUser(
                                    user.id
                                )
                            }

                            className="
                                bg-red-500
                                hover:bg-red-400
                                px-4
                                py-2
                                rounded-lg
                                font-semibold
                            "
                        >
                            Delete User
                        </button>

                    </div>

                ))}

            </div>

        </div>

    </div>
);
}
export default AdminDashboard;
