import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getAllBooks = async () => {

    const token =
        localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/books`,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const getBookById = async (id) => {

    const token =
        localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/books/${id}`,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const searchBooks = async (title) => {

    const token =
        localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/books/search?title=${title}`,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const getBooksByGenre =
async (genre) => {

    const token =
        localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/books/genre?genre=${genre}`,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const uploadBook = async (bookData) => {

    const token =
        localStorage.getItem("token");

    const response = await axios.post(
        `${API_URL}/books`,
        bookData,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const uploadCover = async (file) => {

    const token =
        localStorage.getItem("token");

    const formData = new FormData();

    formData.append("file", file);

    const response =
        await axios.post(
            `${API_URL}/upload/cover`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data"
                }
            }
        );

    return response.data;
};
export const uploadPdf = async (file) => {

    const token =
        localStorage.getItem("token");

    const formData = new FormData();

    formData.append("file", file);

    const response =
        await axios.post(
            `${API_URL}/upload/pdf`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data"
                }
            }
        );

    return response.data;
};
export const getMyBooks = async () => {

    const token =
        localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/my-books`,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const deleteBook = async (id) => {

    const token =
        localStorage.getItem("token");

    const response = await axios.delete(
        `${API_URL}/books/${id}`,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const addToWishlist = async (
    bookId
) => {

    const token =
        localStorage.getItem("token");

    const response = await axios.post(
        `${API_URL}/wishlist/${bookId}`,
        {},
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const getWishlist = async () => {

    const token =
        localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/wishlist`,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    return response.data;
};
export const removeFromWishlist =
    async (bookId) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.delete(
            `${API_URL}/wishlist/${bookId}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const saveProgress =
    async (
        bookId,
        progressPercentage
    ) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.post(
            `${API_URL}/books/${bookId}/progress`,
            {
                progressPercentage
            },
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const getMyProgress =
    async () => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.get(
            `${API_URL}/my-progress`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const getRecommendedBooks =

    async () => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.get(
            `${API_URL}/recommended-books`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );
    

    return response.data;
};
export const getBookReviews =
    async (bookId) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.get(
            `${API_URL}/books/${bookId}/reviews`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};

export const getAverageRating =
    async (bookId) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.get(
            `${API_URL}/books/${bookId}/rating`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const addReview =
    async (
        bookId,
        reviewData
    ) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.post(
            `${API_URL}/books/${bookId}/review`,
            reviewData,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const updateReview =
    async (
        reviewId,
        reviewData
    ) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.put(
            `${API_URL}/reviews/${reviewId}`,
            reviewData,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};

export const deleteReview =
    async (
        reviewId
    ) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.delete(
            `${API_URL}/reviews/${reviewId}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const adminDeleteBook =
    async (bookId) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.delete(
            `${API_URL}/admin/books/${bookId}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const updateBook =
    async (id, bookData) => {

        const token =
            localStorage.getItem(
                "token"
            );

        const response =
            await axios.put(

                `${API_URL}/books/${id}`,

                bookData,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        return response.data;
};
