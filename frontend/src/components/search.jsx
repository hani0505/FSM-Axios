import { useState } from "react";
import { searchPost } from "../services/post";

export function Procurar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const posts = await searchPost(query);
      setResults(posts);
    } catch (err) {
      console.error("Erro ao buscar posts:", err);
      setResults([]);
    }
    setLoading(false);
  }

  return (
    <div>
      <h2>Buscar posts</h2>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Digite título ou conteúdo"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>

      {loading && <p>Carregando...</p>}

      <ul>
        {results.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong> - {post.content}
          </li>
        ))}
      </ul>
    </div>
  );
}
