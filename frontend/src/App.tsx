import { useEffect, useState } from "react";
import { api } from "./lib/api";
import type { Word } from "./types/word";

function App() {
  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<Word[]>("/words/")
      .then((res) => {
        setWords(res.data);
      })
      .catch((err) => {
        console.error("API error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading…</p>;

  return (
    <div className="min-h-screen bg-slate-100 text-black p-8">
      <h1 className="text-2xl font-bold mb-4">Words</h1>

      <ul className="space-y-2">
        {words.map((word) => (
          <li
            key={word.id}
            className="bg-slate-200 p-3 rounded"
          >
            {word.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
