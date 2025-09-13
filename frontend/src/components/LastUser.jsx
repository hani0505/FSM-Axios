// LastUser.js
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/userContext";

export function LastUser() {
  const { users, posts } = useContext(UserContext);
  const [lastUsers, setLastUsers] = useState([]);
  const [lastPosts, setLastPosts] = useState([]);
  const [topUser, setTopUser] = useState({});

  // Atualizar sempre que users ou posts mudarem
  useEffect(() => {
    console.log("LastUser detectou mudança nos dados"); // Para debug
    
    const userArray = Array.isArray(users) ? users : [];
    const postArray = Array.isArray(posts) ? posts : [];

    // Últimos 5 usuários (mais recentes primeiro)
    const latestUsers = [...userArray]
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
      .slice(0, 5);

    // Últimos 5 posts (mais recentes primeiro)
    const latestPosts = [...postArray]
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
      .slice(0, 5);

    // Usuário com mais posts
    const userWithMostPosts = userArray.reduce((prev, curr) => {
      const userPosts = postArray.filter(p => p.authorId === curr.id);
      const prevPosts = postArray.filter(p => p.authorId === prev.id);
      
      return userPosts.length > prevPosts.length ? curr : prev;
    }, {});

    setLastUsers(latestUsers);
    setLastPosts(latestPosts);
    setTopUser(userWithMostPosts);
  }, [users, posts]); // Recarregar quando users ou posts mudarem

  return (
    <div style={{ 
      display: "grid", 
      gap: 16, 
      gridTemplateColumns: "1fr 1fr 1fr",
      marginTop: 20,
      padding: 16,
      border: "1px solid #ddd",
      borderRadius: 8
    }}>
      <div>
        <h3>Últimos usuários cadastrados</h3>
        <ul style={{ paddingLeft: 20 }}>
          {lastUsers.map(u => 
            <li key={u.id} style={{ marginBottom: 8 }}>
              <strong>{u.name}</strong><br />
              <small>{u.email}</small>
            </li>
          )}
        </ul>
      </div>
      
      <div>
        <h3>Últimos posts criados</h3>
        <ul style={{ paddingLeft: 20 }}>
          {lastPosts.map(p => 
            <li key={p.id} style={{ marginBottom: 8 }}>
              <strong>{p.title}</strong><br />
              <small>por: {users.find(u => u.id === p.authorId)?.name || 'Desconhecido'}</small>
            </li>
          )}
        </ul>
      </div>
      
      <div>
        <h3>Usuário mais ativo</h3>
        {topUser.id ? (
          <div>
            <strong>{topUser.name}</strong><br />
            <small>{topUser.email}</small><br />
            <span>
              Posts: {posts.filter(p => p.authorId === topUser.id).length}
            </span>
          </div>
        ) : (
          <p>Nenhum usuário com posts</p>
        )}
      </div>
    </div>
  );
}