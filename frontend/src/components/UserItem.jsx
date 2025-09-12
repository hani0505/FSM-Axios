import { useState, useEffect } from "react";
import { ModalComponent } from "./ModalComponent";
import { AddPost } from "./AddPosts";
<<<<<<< HEAD
import { listarPosts, updatePost, deletePost } from "../services/post";
=======
import { listarPost , deletePost} from "../services/post";
<<<<<<< HEAD
>>>>>>> 8bf3cf9677bb3bd3cca5586cf0ae2ba6e1f8a04b
=======
import { ShowData } from "./ShowData";
>>>>>>> fe0ffd8a98da210c0cc60acf077f69dc798ff50e

export default function UserItem({ user, onUpdate, onDelete,  busy }) {
  const [editing, setEditing] = useState(false);
  const [edit, setEdit] = useState({
    name: user.name ?? "",
    email: user.email ?? "",
  });
  const [posts, setPosts] = useState([]); // sempre inicializa vazio
  //const [busyId, setBusyId] = useState(null); // controla salvar/excluir por item
  const [error, setError] = useState("");


  async function handleUpdatePost(id, patch) {
      //setBusyId(id);
      setError("");
      try {
        const updated = await updatePost(id, patch);
        setPosts((prev) => prev.map((p) => (p.id === id ? updated : p)));
      } catch (e) {
        setError(e.message);
      }
      // } finally {
      //   setBusyId(null);
      // }
    }

  async function handleDeletePost(id) {
      if (!confirm("Excluir este post?")) return;
      //setBusyId(id);
      setError("");
      try {
        await deletePost(id);
        setPosts((prev) => prev.filter((p) => p.id !== id));
      } catch (e) {
        setError(e.message);
      }
      // } finally {
      //   setBusyId(null);
      // }
    }

  // carregar posts do usuário ao montar
  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await listarPosts(); // busca todos os posts
        const userPosts = data.filter((p) => p.authorId === user.id); // filtra só desse user
        setPosts(userPosts);
      } catch (err) {
        console.error("Erro ao carregar posts:", err);
      }
    }
    loadPosts();
  }, [user.id]);

  function cancel() {
    setEditing(false);
    setEdit({ name: user.name ?? "", email: user.email ?? "" });
  }

  async function save() {
    const patch = {};
    if (edit.name !== user.name) patch.name = edit.name;
    if (edit.email !== user.email) patch.email = edit.email;
    if (Object.keys(patch).length === 0) return setEditing(false);
    await onUpdate(user.id, patch);
    setEditing(false);
  }

  // adiciona novo post no estado local
  function handlePostCreated(newPost) {
    setPosts((prev) => [...prev, newPost]);
  }
function updatedPost(post) {
  setPosts((prev) => prev.map((p) => (p.id === post.id ? post : p)));
}
async function handleDeletePost(id){
  if(!confirm('excluir esse post?')) return
  try{
    await deletePost(id)
    setPosts((prev) => prev.filter((p) => p.id != id))
  }catch(error){
    alert(error)
  }
}

  return (
    <li
      style={{
        border: "1px solid #eee",
        borderRadius: 12,
        padding: 12,
        display: "grid",
        gap: 8,
      }}
    >
      {error && (
        <div style={{ margin: "12px 0", padding: 12, background: "#ffe9e9", border: "1px solid #ffcccc", borderRadius: 8 }}>
          <strong>Erro:</strong> {error}
        </div>
      )}
      {!editing ? (
        <>
          <div>
            <strong>#{user.id}</strong> — {user.name}{" "}
            <span style={{ color: "#666" }}>({user.email})</span>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button onClick={() => setEditing(true)} disabled={busy}>
              Editar
            </button>
            <button
              onClick={() => onDelete(user.id)}
              disabled={busy}
              style={{ background: "#ffecec", borderColor: "#ffc9c9" }}
            >
              {busy ? "Processando..." : "Excluir"}
            </button>

            {/* Modal mostrando os posts do usuário */}
<<<<<<< HEAD
            <ModalComponent onUpdate={handleUpdatePost} onDelete={handleDeletePost} posts={posts} />
=======
            <ModalComponent posts={posts} onUpdatePost={updatedPost} onDelete={handleDeletePost}/>
>>>>>>> 8bf3cf9677bb3bd3cca5586cf0ae2ba6e1f8a04b

            {/* Componente para adicionar post */}
            <AddPost userId={user.id} onCreated={handlePostCreated} />
            <ShowData></ShowData>
            <></>
          </div>
        </>
      ) : (
        <>
          <div
            style={{
              display: "grid",
              gap: 8,
              gridTemplateColumns: "1fr 1fr",
            }}
          >
            <input
              placeholder="Nome"
              value={edit.name}
              onChange={(e) =>
                setEdit((s) => ({ ...s, name: e.target.value }))
              }
            />
            <input
              placeholder="Email"
              type="email"
              value={edit.email}
              onChange={(e) =>
                setEdit((s) => ({ ...s, email: e.target.value }))
              }
            />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={save} disabled={busy}>
              {busy ? "Salvando..." : "Salvar"}
            </button>
            <button onClick={cancel} type="button">
              Cancelar
            </button>
          </div>
        </>
      )}
    </li>
  );
}
