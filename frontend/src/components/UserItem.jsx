import { useState, useContext } from "react";
import { ModalComponent } from "./ModalComponent";
import { AddPost } from "./AddPosts";
import { deletePost } from "../services/post";
import { ShowData } from "./ShowData";
import { UserContext } from "../context/userContext"; // Importar o contexto

export default function UserItem({ user, onUpdate, onDelete, busy }) {
  const { posts, addPost, updatePostContext, deletePostContext } = useContext(UserContext);
  const [editing, setEditing] = useState(false);
  const [edit, setEdit] = useState({
    name: user.name ?? "",
    email: user.email ?? "",
  });
  
  // Filtrar posts do usuário atual a partir do contexto
  const userPosts = posts.filter((p) => p.authorId === user.id);

  // Remover o useEffect de carregamento de posts pois agora vem do contexto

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

  // Adiciona novo post usando a função do contexto
  function handlePostCreated(newPost) {
    addPost(newPost); // Agora usa a função do contexto
  }

  function updatedPost(post) {
    updatePostContext(post.id, post); // Usa a função do contexto
  }

  async function handleDeletePost(id) {
    if (!confirm('Excluir esse post?')) return;
    try {
      await deletePost(id);
      deletePostContext(id); // Usa a função do contexto
    } catch (error) {
      alert(error);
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
            <ModalComponent 
              posts={userPosts} 
              onUpdatePost={updatedPost} 
              onDelete={handleDeletePost}
            />

            {/* Componente para adicionar post */}
            <AddPost userId={user.id} onCreated={handlePostCreated} />
            
            <ShowData userId={user.id} />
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