import { useState } from "react";
import { uploadBook, uploadCover, uploadPdf } from "../services/bookService";
function UploadBook() {

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [description, setDescription] = useState("");
    const [genre, setGenre] = useState("");
    const [coverImage, setCoverImage] = useState("");
    const [coverFile, setCoverFile] = useState(null);
    const [pdfFile, setPdfFile] = useState(null);
    const handleUpload = async () => {
        try {
            let coverImagePath = "";
            let pdfFilePath = "";
            if (coverFile) {
                coverImagePath =
                    await uploadCover(
                        coverFile
                    );
            }
            if (pdfFile) {
                console.log(pdfFile);
                pdfFilePath =
                    await uploadPdf(pdfFile);
            }
            console.log("COVER PATH =", coverImagePath);
            console.log("PDF PATH =", pdfFilePath);
            const bookData = {
                title,
                author,
                description,
                genre,
                coverImage:
                    coverImagePath,
                pdfFile:
                    pdfFilePath
            };
            await uploadBook(
                bookData
            );
            alert(
                "Book Uploaded Successfully"
            );
        } catch(error) {
            console.error(error);
            alert(
                "Upload Failed"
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

        <div
            className="
                max-w-2xl
                mx-auto
                bg-slate-900
                border
                border-slate-800
                rounded-2xl
                p-8
                shadow-lg
            "
        >

            <h1
                className="
                    text-4xl
                    font-bold
                    mb-2
                "
            >
                Upload Book 📚
            </h1>

            <p
                className="
                    text-slate-400
                    mb-8
                "
            >
                Share your favorite books with readers.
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

                    placeholder="Book Title"

                    value={title}

                    onChange={(e) =>
                        setTitle(
                            e.target.value
                        )
                    }

                    className="
                        bg-slate-800
                        p-3
                        rounded-lg
                    "
                />

                <input

                    type="text"

                    placeholder="Author"

                    value={author}

                    onChange={(e) =>
                        setAuthor(
                            e.target.value
                        )
                    }

                    className="
                        bg-slate-800
                        p-3
                        rounded-lg
                    "
                />

                <input

                    type="text"

                    placeholder="Genre"

                    value={genre}

                    onChange={(e) =>
                        setGenre(
                            e.target.value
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

                <textarea

                    placeholder="Book Description"

                    value={description}

                    onChange={(e) =>
                        setDescription(
                            e.target.value
                        )
                    }

                    rows="5"

                    className="
                        bg-slate-800
                        p-3
                        rounded-lg
                    "
                />

                <button

                    onClick={
                        handleUpload
                    }

                    className="
                        bg-purple-400
                        hover:bg-purple-300
                        text-slate-950
                        font-semibold
                        py-3
                        rounded-lg
                        transition
                    "
                >
                    Upload Book
                </button>

            </div>

        </div>

    </div>
);
}

export default UploadBook;