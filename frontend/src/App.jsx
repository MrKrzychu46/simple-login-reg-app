import { useEffect, useState } from "react";
import { apiFetch } from "./api/client";

import Navbar from "./components/Navbar";
import Message from "./components/Message";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";

export default function App() {
    const [page, setPage] = useState("home"); // home | auth | dashboard
    const [authMode, setAuthMode] = useState("login"); // login | register

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    const [me, setMe] = useState(null);
    const [dashboard, setDashboard] = useState(null);

    const [info, setInfo] = useState("");
    const [error, setError] = useState("");

    const resetMessages = () => {
        setInfo("");
        setError("");
    };

    const checkMe = async () => {
        try {
            const data = await apiFetch("/me", { method: "GET" });
            setMe(data);
        } catch {
            setMe(null);
        }
    };

    useEffect(() => {
        checkMe();
    }, []);

    useEffect(() => {
        if (!me && page === "dashboard") {
            setPage("auth");
        }
        if (me && page === "auth") {
            setPage("dashboard");
        }
    }, [me, page]);


    const onRegister = async (e) => {
        e.preventDefault();
        resetMessages();
        setDashboard(null);

        try {
            await apiFetch("/register", {
                method: "POST",
                body: JSON.stringify({ username, email, password }),
            });
            setUsername("");
            setEmail("");
            setPassword("");
            setInfo("Rejestracja udana ✅ Teraz możesz się zalogować.");
            setAuthMode("login");
        } catch (err) {
            setError(err.message);
        }
    };

    const onLogin = async (e) => {
        e.preventDefault();
        resetMessages();
        setDashboard(null);

        try {
            const data = await apiFetch("/login", {
                method: "POST",
                body: JSON.stringify({ username, password }),
            });

            // ustaw status zalogowania od razu
            setMe({ username: data.username });

            // opcjonalnie: jeszcze dociągnij /me jako test, że sesja działa:
            // await checkMe();

            setInfo("Zalogowano ✅");
            setPage("dashboard");
        } catch (err) {
            setError(err.message);
        }
    };


    const onLogout = async () => {
        resetMessages();
        setDashboard(null);

        try {
            await apiFetch("/logout", { method: "POST" });
            setMe(null);
            setInfo("Wylogowano ✅");
            setPage("home"); // <<< ważne
        } catch (err) {
            setError(err.message);
        }
    };


    const loadDashboard = async () => {
        resetMessages();
        try {
            const data = await apiFetch("/secure", { method: "GET" });
            setDashboard(data);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar page={page} setPage={(p) => { resetMessages(); setPage(p); }} me={me} onLogout={onLogout} />

            <main className="mx-auto max-w-5xl p-4">
                {page === "home" && <Home setPage={setPage} me={me} />}
                {page === "auth" && (
                    <Auth
                        authMode={authMode}
                        setAuthMode={setAuthMode}
                        username={username}
                        setUsername={setUsername}
                        email={email}
                        setEmail={setEmail}
                        password={password}
                        setPassword={setPassword}
                        onRegister={onRegister}
                        onLogin={onLogin}
                    />
                )}
                {page === "dashboard" && (
                    <Dashboard me={me} dashboard={dashboard} onLoad={loadDashboard} />
                )}

                <Message type="info" text={info} />
                <Message type="error" text={error} />
            </main>
        </div>
    );
}
