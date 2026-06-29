import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBookById, getBookReviews, getAverageRating, addReview, updateReview, deleteReview } from "../services/bookService";

function BookDetails() {

    const { id } = useParams();
    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [rating, setRating] = useState("");
    const [comment, setComment] = useState("");
    const handleEditReview = async (reviewId) => {
        const newRating =
            prompt(
                "New Rating"
            );
        const newComment =
            prompt(
                "New Comment"
            );
        try {
            await updateReview(
                reviewId,
                {
                    rating:
                        Number(
                            newRating
                        ),
                    comment:
                        newComment
                }
            );
            alert(
                "Review Updated"
            );
            fetchReviews();
            fetchAverageRating();
        } catch(error) {
            console.error(error);
        }
    };
    const handleDeleteReview = async (reviewId) => {
        try {
            await deleteReview(
                reviewId
            );
            alert(
                "Review Deleted"
            );
            fetchReviews();
            fetchAverageRating();
        } catch(error) {
            console.error(error);
        }
    };
    const handleAddReview = async () => {
        try {
            await addReview(
                id,
                {
                    rating,
                    comment
                }
            );
            alert(
                "Review Added"
            );
            setRating("");
            setComment("");
            fetchReviews();
            fetchAverageRating();
        } catch(error) {
            console.error(error);
        }
    };
    const fetchAverageRating =
        async () => {
        try {
            const data =
                await getAverageRating(id);
            setAverageRating(data);
        } catch(error) {
            console.error(error);
        }
    };
    const fetchReviews =
        async () => {
        try {
            const data =
                await getBookReviews(id);
            setReviews(data);
        } catch(error) {
            console.error(error);
        }
    };

    const [book, setBook] =
        useState(null);

    useEffect(() => {

        const fetchBook = async () => {

            try {

                const data =
                    await getBookById(id);

                setBook(data);

            } catch(error) {

                console.error(error);
            }
        };

        fetchBook();
        fetchReviews();
        fetchAverageRating();

    }, [id]);

    if(!book) {

        return <h2>Loading...</h2>;
    }

    return (
    <div
        className="
            min-h-screen
            bg-slate-950
            text-white
            p-8
        "
    >
        <div
            className="
                max-w-6xl
                mx-auto
                grid
                md:grid-cols-3
                gap-8
            "
        >

            {/* LEFT SIDE */}

            <div
                className="
                    md:col-span-1
                "
            >
                <img
                    src={`${import.meta.env.VITE_API_URL}${book.coverImage}`}
                    alt={book.title}
                    className="
                        w-full
                        rounded-2xl
                        shadow-xl
                    "
                />

                <button
    onClick={() => {

        if (!book.pdfFile) {

            alert(
                "No PDF available for this book"
            );

            return;
        }

        window.open(
            `${import.meta.env.VITE_API_URL}${book.pdfFile}`,
            "_blank"
        );
    }}

    className="
        w-full
        mt-4
        bg-purple-400
        hover:bg-purple-300
        text-slate-950
        font-semibold
        py-3
        rounded-lg
        transition
    "
>
    Read Book 📖
</button>
            </div>

            {/* RIGHT SIDE */}

            <div
                className="
                    md:col-span-2
                "
            >
                <h1
                    className="
                        text-5xl
                        font-bold
                        mb-3
                    "
                >
                    {book.title}
                </h1>
                <p>
                    Uploaded by {book.user?.username}
                </p>

                <p>
                    {
                        new Date(
                            book.createdAt
                        ).toLocaleDateString(
                            "en-GB",
                            {
                                day: "numeric",
                                month: "short",
                                year: "numeric"
                            }
                        )
                    }
                </p>

                <p
                    className="
                        text-xl
                        text-slate-300
                        mb-2
                    "
                >
                    By {book.author}
                </p>

                <span
                    className="
                        inline-block
                        bg-purple-400
                        text-slate-950
                        px-4
                        py-1
                        rounded-full
                        font-semibold
                        mb-4
                    "
                >
                    {book.genre}
                </span>

                <h3
                    className="
                        text-2xl
                        font-semibold
                        mb-4
                    "
                >
                    ⭐ {averageRating}
                </h3>

                <p
                    className="
                        text-slate-300
                        leading-8
                    "
                >
                    {book.description}
                </p>

                <hr
                    className="
                        border-slate-800
                        my-8
                    "
                />

                <h2
                    className="
                        text-3xl
                        font-bold
                        mb-4
                    "
                >
                    Add Review
                </h2>

                <input
                    type="number"
                    placeholder="Rating (1-5)"
                    value={rating}
                    onChange={(e) =>
                        setRating(e.target.value)
                    }
                    className="
                        w-full
                        bg-slate-800
                        p-3
                        rounded-lg
                        mb-4
                    "
                />

                <textarea
                    placeholder="Write your thoughts..."
                    value={comment}
                    onChange={(e) =>
                        setComment(e.target.value)
                    }
                    rows="4"
                    className="
                        w-full
                        bg-slate-800
                        p-3
                        rounded-lg
                    "
                />

                <button
                    onClick={handleAddReview}
                    className="
                        mt-4
                        bg-purple-400
                        hover:bg-purple-300
                        text-slate-950
                        font-semibold
                        px-6
                        py-3
                        rounded-lg
                    "
                >
                    Submit Review
                </button>

                <hr
                    className="
                        border-slate-800
                        my-8
                    "
                />

                <h2
                    className="
                        text-3xl
                        font-bold
                        mb-4
                    "
                >
                    Reviews
                </h2>

                {
                    reviews.map((review) => (

                        <div
                            key={review.id}
                            className="
                                bg-slate-900
                                border
                                border-slate-800
                                rounded-xl
                                p-4
                                mb-4
                            "
                        >
                            <h4
                                className="
                                    text-purple-300
                                    font-semibold
                                "
                            >
                                ⭐ {review.rating}
                            </h4>

                            <p
                                className="
                                    text-slate-300
                                    mt-2
                                    mb-4
                                "
                            >
                                {review.comment}
                            </p>

                            <div
                                className="
                                    flex
                                    gap-3
                                "
                            >
                                <button
                                    onClick={() =>
                                        handleEditReview(review.id)
                                    }
                                    className="
                                        bg-blue-500
                                        px-4
                                        py-2
                                        rounded-lg
                                    "
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        handleDeleteReview(review.id)
                                    }
                                    className="
                                        bg-red-500
                                        px-4
                                        py-2
                                        rounded-lg
                                    "
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    </div>
);
}
export default BookDetails;
