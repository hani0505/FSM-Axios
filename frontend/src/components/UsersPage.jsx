// UsersPage.js
import { useEffect, useState, useContext } from "react";
import { createUser, updateUser, deleteUser } from "../services/users";
import UserForm from "./UserForm";
import UsersList from "./UsersList";
import { LastUser } from "./LastUser";
import { UserContext } from '../context/userContext';
import { countUser } from "../services/post"; // Mantenha apenas countUser
import { Procurar } from "./search";

export default function UsersPage() {
  const { users, posts, loading, error, addUser, updateUserContext, deleteUserContext, refreshData } = useContext(UserContext);
  const [busyId, setBusyId] = useState(null);
  const [pageError, setPageError] = useState("");
  const [userCount, setUserCount] = useState(0);

  // Calcular totais baseado no contexto (atualiza automaticamente)
  const totals = {
    users: users.length, // Agora vem do contexto
    posts: posts.length  // Agora vem do contexto
  };

  useEffect(() => {
    async function fetchUserCount() {
      try {
        const count = await countUser();
        setUserCount(count);
      } catch (err) {
        console.error("erro ao buscar total de usuários", err);
        // Se der erro, usa o length do contexto como fallback
        setUserCount(users.length);
      }
    }
    fetchUserCount();
  }, [users.length]); // Recarregar quando o número de usuários mudar

  async function handleCreate(form) {
    setPageError("");
    try {
      const user = await createUser(form);
      addUser(user);
      return true;
    } catch (e) {
      setPageError(e.message);
      return false;
    }
  }

  async function handleUpdate(id, patch) {
    setBusyId(id);
    setPageError("");
    try {
      const updated = await updateUser(id, patch);
      updateUserContext(id, updated);
    } catch (e) {
      setPageError(e.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Excluir este usuário?")) return;
    setBusyId(id);
    setPageError("");
    try {
      await deleteUser(id);
      deleteUserContext(id);
    } catch (e) {
      setPageError(e.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleReload() {
    try {
      await refreshData();
      // Atualizar contagem de usuários do servidor
      const count = await countUser();
      setUserCount(count);
    } catch (err) {
      console.error("Erro ao recarregar:", err);
    }
  }

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: 24, maxWidth: 720, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 8 }}>Usuários</h1>
      <p style={{ marginTop: 0, color: "#666" }}>
        Camadas: <code>Componentes → services/users.js → api.js (Axios)</code>
      </p>
      
      <section style={{ margin: "24px 0", padding: 16, border: "1px solid #eee", borderRadius: 12 }}>
        <h2 style={{ marginTop: 0 }}>Criar novo usuário</h2>
        <UserForm onSubmit={handleCreate} />
      </section>

      {(error || pageError) && (
        <div style={{ margin: "12px 0", padding: 12, background: "#ffe9e9", border: "1px solid #ffcccc", borderRadius: 8 }}>
          <strong>Erro:</strong> {error || pageError}
        </div>
      )}
       
      <Procurar />

      <section style={{ marginTop: 24 }}>
        <h2 style={{ marginTop: 0 }}>Lista de usuários</h2>
        {loading ? (
          <p>Carregando...</p>
        ) : users.length === 0 ? (
          <p>Nenhum usuário ainda.</p>
        ) : (
          <UsersList
            users={users}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            busyId={busyId}
          />
        )}
      </section>

      <section>
        <p>Total de usuários: {userCount} </p>
        
        <p>Total de posts: {totals.posts}</p>
      </section>
      
      <LastUser/>
      
      <div style={{ marginTop: 24 }}>
        <button onClick={handleReload} disabled={loading}>
          {loading ? "Carregando..." : "Recarregar"}
        </button>
      </div>
    </main>
  );
}