// import { useEffect, useState } from "react";
// import { api } from "./lib/api";
// import type { Word } from "./types/word";

// function App() {
//   const [words, setWords] = useState<Word[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api
//       .get<Word[]>("/words/")
//       .then((res) => {
//         setWords(res.data);
//       })
//       .catch((err) => {
//         console.error("API error:", err);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p>Loading…</p>;

//   return (
//     <div className="min-h-screen bg-slate-100 text-black p-8">
//       <h1 className="text-2xl font-bold mb-4">Words</h1>

//       <ul className="space-y-2">
//         {words.map((word) => (
//           <li
//             key={word.id}
//             className="bg-slate-200 p-3 rounded"
//           >
//             {word.text}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;





import { useState } from "react";
import { api } from "./lib/api";

function App() {
  const [username, setUsername] = useState("doccontrol");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [companies, setCompanies] = useState<any[]>([]);
  const [error, setError] = useState("");

  const login = async () => {
    setError("");
    try {
      const res = await api.post("/token/", { username, password });
      const access = res.data.access;
      setToken(access);

      // 🔑 attach token
      api.defaults.headers.common["Authorization"] = `Bearer ${access}`;

      // 🔥 real API call
      const companiesRes = await api.get("/companies/");
      setCompanies(companiesRes.data);
    } catch (err) {
      console.error(err);
      setError("Login or API call failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>DocControl</h1>

      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      /><br /><br />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />

      <button onClick={login}>Login</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {companies.length > 0 && (
        <>
          <h2>Companies</h2>
          <ul>
            {companies.map((c) => (
              <li key={c.id}>{c.name}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
