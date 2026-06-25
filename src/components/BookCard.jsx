import { Link } from "react-router-dom";

function BookCard({ book, handleWishlist }) {

    return (

        <div
            style={{
                border: "1px solid gray",
                padding: "15px",
                marginBottom: "15px",
                width: "300px"
            }}
        >

            <img
                src={book.coverImage}
                alt={book.title}
                width="200"
            />

            <h3>{book.title}</h3>

            <p>Author: {book.author}</p>

            <p>Genre: {book.genre}</p>

            <Link to={`/books/${book.id}`}>
                <button>
                    View Details
                </button>
            </Link>
            <button
                onClick={() =>
                    handleWishlist(book.id)
                }
            >
                Add To Wishlist
            </button>

        </div>
    );
}

export default BookCard;