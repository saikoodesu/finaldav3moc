"use client";

import style from "./loading.module.css";

export default function Loading() {
    return (
        <main className={style.main}>
            <h1>Loading...</h1>
            <p>Please wait while we load your anime.</p>
        </main>
    );
}