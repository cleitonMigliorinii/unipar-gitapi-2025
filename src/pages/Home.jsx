import { useState } from "react";
import { getUser, getUserRepos } from "../api/githubApi";
import { SearchBar } from "../components/SearchBar";
import { UserProfile } from "../components/UserProfile";

export function Home() {
    const [username, setUsername] = useState("");
    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (username) => {
        setLoading(true);
    };

    return (
        <div style={{ padding: "40px" }}>
            <h1 style={{ textAlign: "center", marginBottom: "24px" }}>
                Buscador de Perfis GitHub
            </h1>


            {loading && <p style={{ textAlign: "center" }}>Carregando...</p>}
            {error && <p style={{ textAlign: "center", color: "#dc2626" }}>{error}</p>}

        </div>
    );
}
