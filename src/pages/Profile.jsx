import { useEffect, useState } from "react";
import {uploadProfilePicture}from "../services/userService";
import { getProfile, updateProfile } from "../services/userService";

function Profile() {

    const [username, setUsername] = useState("");
    const [bio, setBio] = useState("");
    const [favoriteGenre, setFavoriteGenre] = useState("");
    const [profilePicture, setProfilePicture] = useState("");
    const [user, setUser] = useState(null);
    const [profileFile, setProfileFile] = useState(null);
    const handleUpdate = async () => {
        try {
            let profilePicturePath =
    profilePicture;

if (profileFile) {

    profilePicturePath =
        await uploadProfilePicture(
            profileFile
        );
}

const updatedUser =
    await updateProfile({
        username,
        bio,
        favoriteGenre,
        profilePicture:
            profilePicturePath
    });
            setUser(updatedUser);
            alert("Profile Updated");
        } catch(error) {
            console.error(error);
        }
    };
    useEffect(() => {

        const fetchProfile =
            async () => {

            try {

                const data =
                    await getProfile();

                setUser(data);
                setUsername(data.username || "");
                setBio(data.bio || "");
                setFavoriteGenre(data.favoriteGenre || "");
                setProfilePicture(data.profilePicture || "");

            } catch(error) {

                console.error(error);
            }
        };

        fetchProfile();

    }, []);

    if (!user) {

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
                max-w-3xl
                mx-auto
            "
        >

            <div
                className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-2xl
                    p-8
                    shadow-lg
                    mb-8
                "
            >

                <div
                    className="
                        flex
                        flex-col
                        items-center
                    "
                >

                    {user.profilePicture ? (

                        <img
                            src={`${import.meta.env.VITE_API_URL}${user.profilePicture}`}
                            alt="Profile"
                            className="
                                w-32
                                h-32
                                rounded-full
                                object-cover
                                border-4
                                border-purple-400
                                mb-4
                            "
                        />
    


                    ) : (

                        <div
                            className="
                                w-32
                                h-32
                                rounded-full
                                bg-slate-800
                                flex
                                items-center
                                justify-center
                                text-4xl
                                mb-4
                            "
                        >
                            👤
                        </div>

                    )}

                    <h1
                        className="
                            text-3xl
                            font-bold
                        "
                    >
                        {user.username}
                    </h1>

                    <p
                        className="
                            text-slate-400
                            mt-2
                        "
                    >
                        {user.email}
                    </p>

                    <div
                        className="
                            flex
                            gap-3
                            mt-4
                        "
                    >

                        <span
                            className="
                                bg-purple-400
                                text-slate-950
                                px-3
                                py-1
                                rounded-full
                                font-semibold
                            "
                        >
                            {user.favoriteGenre}
                        </span>

                        <span
                            className="
                                bg-slate-800
                                px-3
                                py-1
                                rounded-full
                            "
                        >
                            {user.role}
                        </span>

                    </div>

                </div>

                <div
                    className="
                        mt-8
                    "
                >

                    <h3
                        className="
                            text-xl
                            font-semibold
                            mb-2
                        "
                    >
                        Bio
                    </h3>

                    <p
                        className="
                            text-slate-400
                        "
                    >
                        {user.bio || "No bio added yet"}
                    </p>

                </div>

            </div>

            <div
                className="
                    bg-slate-900
                    border
                    border-slate-800
                    rounded-2xl
                    p-8
                "
            >

                <h2
                    className="
                        text-2xl
                        font-bold
                        mb-6
                    "
                >
                    Edit Profile
                </h2>

                <div
                    className="
                        flex
                        flex-col
                        gap-4
                    "
                >

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) =>
                            setUsername(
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
                        placeholder="Bio"
                        value={bio}
                        onChange={(e) =>
                            setBio(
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
                        placeholder="Favorite Genre"
                        value={favoriteGenre}
                        onChange={(e) =>
                            setFavoriteGenre(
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
                            setProfileFile(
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

                        onClick={
                            handleUpdate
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
                        Update Profile
                    </button>

                </div>

            </div>

        </div>

    </div>
);
}

export default Profile;