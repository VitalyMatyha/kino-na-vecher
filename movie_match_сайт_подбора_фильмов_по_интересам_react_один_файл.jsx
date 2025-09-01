import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Film } from "lucide-react";

export default function MovieMatch() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("dark");
  const [backgroundStyle, setBackgroundStyle] = useState("collage");

  const API_KEY = ""; // Вставь сюда TMDb Bearer-токен (v4)

  async function fetchMovies() {
    if (!API_KEY) {
      setMovies([
        { id: 1, title: "Inception", overview: "A mind-bending thriller." },
        { id: 2, title: "The Matrix", overview: "Reality is not what it seems." },
        { id: 3, title: "Interstellar", overview: "Journey through space and time." },
      ]);
      return;
    }

    const res = await fetch(`https://api.themoviedb.org/3/search/movie?query=${query}`, {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    setMovies(data.results || []);
  }

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-500 ${
        theme === "dark" ? "bg-gray-950 text-white" : "bg-gray-100 text-black"
      } font-sans`}
      style={{
        backgroundImage:
          backgroundStyle === "collage"
            ? `url('https://image.tmdb.org/t/p/original/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg'), url('https://image.tmdb.org/t/p/original/9O1Iy9od7zGz7c5tRz8mxvJ2r5q.jpg')`
            : `url('https://image.tmdb.org/t/p/original/sg7klpt1xwK1IJIRUH6uIjk52n3.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        fontFamily: '"Poppins", sans-serif',
      }}
    >
      <div className="backdrop-brightness-50 min-h-screen p-6">
        <motion.div
          className="flex items-center gap-3 mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Film size={40} className="text-yellow-400" />
          <h1 className="text-3xl font-extrabold text-yellow-400 tracking-wide">КиноНаВечер</h1>
        </motion.div>

        <motion.p
          className="mb-6 text-lg text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Подбери идеальный фильм для уютного вечера 🎥🍿
        </motion.p>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Введите интерес или жанр..."
            className="px-3 py-2 rounded-lg text-black w-full border focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button onClick={fetchMovies}>Найти</Button>
        </div>

        <div className="flex gap-3 mb-6">
          <Button variant="secondary" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>Переключить тему</Button>
          <Button variant="secondary" onClick={() => setBackgroundStyle(backgroundStyle === "collage" ? "single" : "collage")}>Сменить фон</Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {movies.map((movie) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              whileHover={{ scale: 1.05 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="bg-gray-800/80 text-white rounded-2xl shadow-lg backdrop-blur-md hover:shadow-2xl transition-shadow duration-300">
                <CardContent className="p-4">
                  <h2 className="text-xl font-semibold mb-2">{movie.title}</h2>
                  <p className="text-sm text-gray-300">{movie.overview || "Нет описания."}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
