import {
    useEffect,
    useState
}
from "react";

import {
    getMyProgress
}
from "../services/bookService";

function MyProgress() {

    const [progress,
        setProgress]
        = useState([]);

    const fetchProgress =
        async () => {

        try {

            const data =
                await getMyProgress();
                console.log(data);

            setProgress(data);

        } catch(error) {

            console.error(error);
        }
    };

    useEffect(() => {

        fetchProgress();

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
            Reading Progress 📖
        </h1>

        <p
            className="
                text-slate-400
                mb-8
            "
        >
            Track your reading journey
        </p>

        {progress.length === 0 ? (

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
                    No Reading Progress Yet
                </h2>

                <p
                    className="
                        text-slate-400
                    "
                >
                    Save reading progress from the dashboard.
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

                {progress.map((item) => (

                    <div

                        key={item.id}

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
                                mb-4
                            "
                        >
                            {item.book.title}
                        </h3>

                        <p
                            className="
                                text-slate-400
                                mb-3
                            "
                        >
                            Progress:
                            {" "}
                            {item.progressPercentage}%
                        </p>

                        <div
                            className="
                                w-full
                                bg-slate-800
                                rounded-full
                                h-4
                            "
                        >

                            <div

                                className="
                                    bg-purple-400
                                    h-4
                                    rounded-full
                                    transition-all
                                "

                                style={{
                                    width:
                                        `${item.progressPercentage}%`
                                }}

                            />

                        </div>

                    </div>

                ))}

            </div>

        )}

    </div>
);
}

export default MyProgress;