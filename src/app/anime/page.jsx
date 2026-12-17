
"use client";

import { useState, useEffect } from "react";
import style from "./page.module.css";
import Link from "next/link";

export default function Anime() {
    const [anime, setAnime] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        async function getanime() {
            setLoading(true)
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

    return (
    <main className={style.main}>
        <h1 className={style.title}>Explore anime</h1>
        <p className={style.description}>
                Discover your next favorite anime.
         </p>

        <input className={style.search} type="text" placeholder="Search anime..." value={search} onChange={(e) => setSearch(e.target.value)}/>

    {loading ? (
            <p className={style.wait}>Loading your animes...</p>
        ) : (
            <div className={style.grid}>
        {anime.map((item) => (
        <Link href={`/anime/${item.id}`} key={item.id} className={style.card}>
        <img src={item.coverImage.large} alt={item.title.english}/>
        <h3>{item.title.english}</h3>
        <p>⭐ {item.averageScore ?? "N/A"}</p>
       </Link>
        ))}
    </div>
)}
    </main>
    );
}
