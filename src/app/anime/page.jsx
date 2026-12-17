
"use client";

import { useState, useEffect } from "react";
import style from "./page.module.css";

export default function Anime() {
    const [anime, setAnime] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedAnime, setSelectedAnime] = useState(null);
    const [library, setLibrary] = useState([]);

    useEffect(() => {
    const savedanime = JSON.parse(
        localStorage.getItem("animeLibrary") || "[]"
    );
    setLibrary(savedanime);
}, []);

    useEffect(() => {
        async function getanime() {
        const query = `
            query ($search: String) {
            Page(perPage: 12) {
            media(
                type: ANIME,
                search: $search,
                sort: POPULARITY_DESC,
                isAdult: false
            ) {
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
    }
`;       
 const response = await fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
           },
        body: JSON.stringify({
        query,
        variables: {
    search: search.trim() || undefined
}
})
    });
     const result = await response.json();
     console.log(result);
    if (!result.data) {
        console.log(result.errors); return;
    }
        setAnime(result.data.Page.media);
        setLoading(false);
        }

        getanime();
}, [search]);

function addtolibrary(selectedAnime) {
    const alreadyadded = library.some(
        (item) => item.id === selectedAnime.id
    );

    if (alreadyadded) return;

    const animewithstatus = { ...selectedAnime, status: "Plan to Watch"};

const updatedlibrary = [...library, animewithstatus];

    setLibrary(updatedlibrary);

    localStorage.setItem(
        "animeLibrary",
        JSON.stringify(updatedlibrary)
    );
}

    return (
    <main className={style.main}>
        <h1 className={style.title}>Explore anime</h1>
        <p className={style.description}>
                Discover your next favorite anime.
         </p>

        <input
            className={style.search}
            type="text"
            placeholder="Search anime..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />

    {loading ? (
            <p className={style.wait}>Loading your animes...</p>
        ) : (
            <div className={style.grid}>
        {anime.map((item) => (
        <div key={item.id} className={style.card} onClick={() => setSelectedAnime(item)}>
        <img src={item.coverImage.large} alt={item.title.english}/>
    <h3>{item.title.english}</h3>
    <p>⭐ {item.averageScore ?? "N/A"}</p>
            </div>
        ))}
    </div>
)}

    {selectedAnime && (
        <div className={style.overlay} onClick={() => setSelectedAnime(null)}>
        <div className={style.modal}onClick={(e) => e.stopPropagation()}>    
        <button  className={style.closebutton}onClick={() => setSelectedAnime(null)}>
              x
        </button>
        <div className={style.forthebutton}>
        <img src={selectedAnime.coverImage.large}  alt={selectedAnime.title.english}/>
            <button className={style.addbutton}onClick={() => addtolibrary(selectedAnime)}
    disabled={library.some(
    (item) => item.id === selectedAnime.id
    )}>
    {library.some((item) => item.id === selectedAnime.id)
        ? "✓ Added to Library"
        : "+ Add to Library"}
</button>
</div>
    <div>
        <h2>
            {selectedAnime.title.english}
        </h2>
        <p>
        ⭐ {selectedAnime.averageScore ?? "N/A"}/100
        </p>
        <p>
            {selectedAnime.description || "No description available."}
        </p>
    </div>
        </div>
        </div>
    )}
    </main>
    );
}
