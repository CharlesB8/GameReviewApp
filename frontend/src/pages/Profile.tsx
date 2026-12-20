import {useEffect, useState} from "react";
import api from "../api";
import {User} from "../models/User";
import Header from "./components/Header";

export default function Profile() {
    const [user, setUser] = useState<User>();
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        // Use the demo account until sign-in is available.
        api.get<User>("/users/1", {signal: controller.signal})
            .then(({data}) => setUser(data))
            .catch(err => {
                if (!controller.signal.aborted) {
                    setError(err.response?.status === 404 ? "Profile not found." : "Could not load profile. Please refresh.");
                }
            });
        return () => controller.abort();
    }, []);

    return (
        <>
            <Header title="Profile" />
            <main className="mx-auto mt-10 max-w-lg rounded-lg border p-6">
                {error && <p role="alert">{error}</p>}
                {!user && !error && <p role="status">Loading profile...</p>}
                {user && <>
                    <h2 className="text-2xl font-bold">{[user.firstName, user.lastName].filter(Boolean).join(" ") || user.username}</h2>
                    <p className="text-gray-600">@{user.username}</p>
                    {user.bio && <p className="my-4">{user.bio}</p>}
                    <p className="break-all">{user.email}</p>
                </>}
            </main>
        </>
    );
}
