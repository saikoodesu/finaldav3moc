"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import style from "./page.module.css";

export default function AnimeDetails() {
const { id } = useParams();
const [anime, setAnime] = useState(null);
const [loading, setLoading] = useState(true);
const [library, setLibrary] = useState([]);

useEffect(() => {
    const savedanime = JSON.parse(
        localStorage.getItem("animeLibrary") || "[]"
    );
    setLibrary(savedanime);
}, []);

useEffect(() => {
    async function getanime() {
        console.log("Fetching anime ID:", id);
        setLoading(true);
        const query = `
            query ($id: Int) {
            Media(id: $id, type: ANIME) {
                id
                title {
                english
                }
                coverImage {
                large
                }
                averageScore
                description(asHtml: false)
                }
            }
        `;
    try {
        const response = await fetch(
            "https://graphql.anilist.co",
            {
                method: "POST",
                headers: {
                "Content-Type": "application/json"
                },
                body: JSON.stringify({
                query,
                variables: {
                id: Number(id)
                }
                })
            }
        );

    const result = await response.json();

    console.log("Anime ID:", id);
console.log("API response:", result);

            setAnime(result.data?.Media || null);
            } catch (error) {
                console.error(error);
                setAnime(null);
            } finally {
                setLoading(false);
            }
        }

        getanime();
    }, [id]);

    function addtolibrary() {
        const alreadyadded = library.some(
        (item) => item.id === anime.id
        );
        if (alreadyadded) return;
        const animewithstatus = {
            ...anime,
            status: "Plan to Watch"
        };
        const updatedlibrary = [...library, animewithstatus];
        setLibrary(updatedlibrary);
        localStorage.setItem(
        "animeLibrary",
        JSON.stringify(updatedlibrary)
        );
    }

    if (loading) {
    return <main className={style.wait}>Loading anime...</main>;
    }

    if (!anime) {
    return <main className={style.wait}>Anime not found.</main>;
    }

    return (
     <main className={style.main}>
        <div className={style.details}>
            <img src={anime.coverImage.large} alt={anime.title.english || "Anime cover"} />
    <div>
        <h1>{anime.title.english || "Untitled anime"}</h1>
        <p>
            ⭐ {anime.averageScore ?? "N/A"}/100
        </p>
        <p>
            {anime.description || "No description available."}
        </p>
            <button onClick={addtolibrary} disabled={library.some((item) => item.id === anime.id)}>
                {library.some(
                    (item) => item.id === anime.id
                )
                    ? "✓ Added to Library"
                    : "+ Add to Library"}
            </button>
        </div>
    </div>
</main>
);
}
