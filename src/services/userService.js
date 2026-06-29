import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getProfile =
    async () => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.get(
            `${API_URL}/profile`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const updateProfile =
    async (profileData) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.put(
            `${API_URL}/profile`,
            profileData,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const getAllUsers =
    async () => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.get(
            `${API_URL}/admin/users`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};

export const deleteUser =
    async (userId) => {

    const token =
        localStorage.getItem("token");

    const response =
        await axios.delete(
            `${API_URL}/admin/users/${userId}`,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`
                }
            }
        );

    return response.data;
};
export const uploadProfilePicture = async (file) => {

    const formData = new FormData();

    formData.append(
        "file",
        file
    );

    const response =
        await axios.post(
            `${API_URL}/upload/profile-picture`,
            formData
        );

    return response.data;
};