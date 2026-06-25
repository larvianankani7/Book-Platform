import { useEffect, useState } from "react";
import {
    uploadCover,
    uploadPdf
}
from "../services/bookService";
import {
    useParams,
    useNavigate
} from "react-router-dom";

import {
    getBookById,
    updateBook
} from "../services/bookService";

function EditBook() {

    const { id } =
        useParams();

    const navigate =
        useNavigate();
    
    const [book, setBook] =
    useState(null);

    const [title, setTitle] =
        useState("");

    const [author, setAuthor] =
        useState("");

    const [description,
        setDescription] =
        useState("");

    const [genre,
        setGenre] =
        useState("");

    const [coverFile, setCoverFile] =
    useState(null);

    const [pdfFile, setPdfFile] =
    useState(null);

    useEffect(() => {

        const fetchBook =
            async () => {

                const fetchedBook =
    await getBookById(id);

setBook(
    fetchedBook
);

setTitle(
    fetchedBook.title
);

setAuthor(
    fetchedBook.author
);

setDescription(
    fetchedBook.description
);

setGenre(
    fetchedBook.genre
);
            };

        fetchBook();

    }, [id]);

    const handleSubmit =
        async (e) => {

            e.preventDefault();

            try {

                let coverImagePath = book.coverImage;
                let pdfFilePath = book.pdfFile;

                if (coverFile) {
                    coverImagePath =
                        await uploadCover(
                            coverFile
                        );
                }
                if (pdfFile) {
                    pdfFilePath =
                        await uploadPdf(
                            pdfFile
                        );
                }
                const updatedBook = {

                    title,
                    author,
                    description,
                    genre,

                    coverImage:
                        coverImagePath,

                    pdfFile:
                        pdfFilePath
                };
                await updateBook(
                    id,
                    updatedBook
                );

                alert(
                    "Book Updated"
                );

                navigate(
                    "/my-books"
                );

            } catch(error) {

                console.error(
                    error
                );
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
                    text-3xl
                    font-bold
                    mb-6
                "
            >
                Edit Book
            </h1>

            <form
                onSubmit={
                    handleSubmit
                }
                className="
                    flex
                    flex-col
                    gap-4
                    max-w-lg
                "
            >

                <input
                    value={title}
                    onChange={(e) =>
                        setTitle(
                            e.target.value
                        )
                    }
                    placeholder="Title"
                    className="
                        bg-slate-900
                        p-3
                        rounded-lg
                    "
                />

                <input
                    value={author}
                    onChange={(e) =>
                        setAuthor(
                            e.target.value
                        )
                    }
                    placeholder="Author"
                    className="
                        bg-slate-900
                        p-3
                        rounded-lg
                    "
                />

                <input
                    value={genre}
                    onChange={(e) =>
                        setGenre(
                            e.target.value
                        )
                    }
                    placeholder="Genre"
                    className="
                        bg-slate-900
                        p-3
                        rounded-lg
                    "
                />

                <textarea
                    value={description}
                    onChange={(e) =>
                        setDescription(
                            e.target.value
                        )
                    }
                    placeholder="Description"
                    className="
                        bg-slate-900
                        p-3
                        rounded-lg
                    "
                />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                        setCoverFile(
                            e.target.files[0]
                        )
                    }
                    className="
                        bg-slate-800
                        p-3
                        rounded-lg
                    "
                />
                <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) =>
                        setPdfFile(
                            e.target.files[0]
                        )
                    }
                    className="
                        bg-slate-800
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
                        font-semibold
                        py-3
                        rounded-lg
                    "
                >
                    Save Changes
                </button>

            </form>

        </div>
    );
}

export default EditBook;