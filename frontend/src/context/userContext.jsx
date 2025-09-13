// context/userContext.js
import { createContext, useState,  useEffect } from "react";
import { listUsers } from "../services/users";
import { listarPost } from "../services/post";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Carregar dados iniciais
  const loadData = async () => {
    setLoading(true);
    try {
      const [usersData, postsData] = await Promise.all([
        listUsers(),
        listarPost()
      ]);
      setUsers(usersData);
      setPosts(postsData);
      setError("");
    } catch (err) {
      setError("Erro ao carregar dados: " + err.message);
      console.error("Erro no contexto:", err);
    } finally {
      setLoading(false);
    }
  };

  // Funções para atualizar usuarios
  const addUser = (newUser) => {
    setUsers(prev => [...prev, newUser]);
  };

  const updateUserContext = (id, updatedData) => {
    setUsers(prev => prev.map(user => 
      user.id === id ? { ...user, ...updatedData } : user
    ));
  };

  const deleteUserContext = (id) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  // Funções para atualizar posts
  const addPost = (newPost) => {
    setPosts(prev => [...prev, newPost]);
    console.log("Post adicionado ao contexto:", newPost); // Para debug
  };

  const updatePostContext = (id, updatedData) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, ...updatedData } : post
    ));
    console.log("Post atualizado no contexto:", id, updatedData); // Para debug
  };

  const deletePostContext = (id) => {
    setPosts(prev => prev.filter(post => post.id !== id));
    console.log("Post removido do contexto:", id); // Para debug
  };

  // Carregar dados quando o provider for montado
  useEffect(() => {
    loadData();
  }, []);

  const value = {
    users,
    posts,
    loading,
    error,
    addUser,
    updateUserContext,
    deleteUserContext,
    addPost,
    updatePostContext,
    deletePostContext,
    refreshData: loadData
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export { UserContext };