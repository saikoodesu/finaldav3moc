"use client";

import { useState, useEffect } from "react";
import style from "./page.module.css";

export default function Library() {
    const [anime, setAnime] = useState([]);
    const [category, setCategory] = useState("All");
    const [selectedAnime, setSelectedAnime] = useState(null);

    const categories = [
        "All",
        "Watching",
        "Completed",
        "Plan to Watch",
        "Dropped"
    ];

    useEffect(() => {
        const savedanime = JSON.parse(localStorage.getItem("animeLibrary") || "[]");
        setAnime(savedanime);
    }, []);

    function changecategory(newcategory) {
    const updatedanime = anime.map((item) =>
        item.id === selectedAnime.id
            ? { ...item, status: newcategory }
            : item
    );
    setAnime(updatedanime);
    localStorage.setItem(
        "animeLibrary",
        JSON.stringify(updatedanime)
    );
    setSelectedAnime({
        ...selectedAnime,
        status: newcategory
    });
}

function removefromlibrary() {
    const updatedanime = anime.filter(
        (item) => item.id !== selectedAnime.id
    );
    setAnime(updatedanime);
    localStorage.setItem(
        "animeLibrary",
        JSON.stringify(updatedanime)
    );
    setSelectedAnime(null);
}

const filteredanime = category === "All"
    ? anime
    : anime.filter(
        (item) => (item.status || "Plan to Watch") === category
        );

    return (
        <main className={style.main}>
        <h1 className={style.title}>My Library</h1>
        <p className={style.description}>
            Your personal collection of anime.
        </p>
        <div className={style.categories}>
        {categories.map((item) => (
            <button key={item} className={category === item ? style.active : ""} onClick={() => setCategory(item)}>
            {item}
            </button>
            ))}
        </div>
        {filteredanime.length === 0 ? (
            <div className={style.empty}>
                <h2>Your library is empty</h2>
                <p>Explore anime and add your favorites here!</p>
            </div>
        ) : (
            <div className={style.grid}>
            {filteredanime.map((item) => (
            <div key={item.id} className={style.card} onClick={() => setSelectedAnime(item)}>
                <img src={item.coverImage.large} alt={item.title.english}/>
            <h3>{item.title.english}</h3>
            </div>
            ))}
        </div>
        )}
        {selectedAnime && (
    <div className={style.overlay} onClick={() => setSelectedAnime(null)}>
        <div className={style.modal} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedAnime(null)}>
                x
            </button>
            <img src={selectedAnime.coverImage.large} alt={selectedAnime.title.english}/>
            <div className={style.details}>
        <h2 className={style.title2}>{selectedAnime.title.english}</h2>
        <p className={style.description2}>
            Current category: {selectedAnime.status || "Plan to Watch"}
        </p>
        <h3>Change category</h3>
    <select value={selectedAnime.status || "Plan to Watch"} onChange={(e) => changecategory(e.target.value)}>
    {categories.slice(1).map((item) => (
        <option key={item} value={item}>
            {item}
        </option>
    ))}
</select>
        <button className={style.removebutton} onClick={removefromlibrary}>
            Remove from library
        </button>
            </div>
        </div>
    </div>
)}
    </main>
);
}