const express = require("express");
const cors = require("cors"); // CÓDIGO NOVO
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(cors()); // CÓDIGO NOVO APONTA o nosso front
app.use(express.json());

const PORT = 3000;

function parseId(idStr) {
  const id = Number(idStr);
  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error("ID inválido");
    err.status = 400;
    throw err;
  }
  return id;
}

app.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: {
        id: "asc",
      },
      include: {
        posts: {
          omit: {
            authorId: true,
          },
        },
      },
    });
    res.json(users);
  } catch {
    res.status(500).json({ error: "Erro ao buscar usuários" });
  }
});
//total de users
app.get("/users/count", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: {
        id: "asc",
      },
    });

    const countUsers = users.length;
    return res.status(200).json({
      qntd_users: countUsers,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

//users mais recentes
app.get("/users/recent", async (req, res) => {
  try {
    const { limit } = req.query;
    const take = limit? Number(limit) : 5
    const recentUsers = await prisma.user.findMany({
      orderBy: {
        id: "desc",
      },
      take,
    });
    return res.status(200).json(recentUsers);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

//user com mais posts
app.get("/users/stats/top-user", async(req, res) => {
  try {
    const users = await prisma.user.findMany({
    include: {
      posts: true
    }
  })

  const sortUsers = users.sort((a,b) => b.posts.length - a.posts.length)
  const topUser = sortUsers[0]

  return res.status(200).json(topUser)
  } catch (error) {
    return res.status(500).json({error: error.message})
  }
})

app.get("/users/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        posts: {
          omit: {
            authorId: true,
          },
        },
      },
    });
    if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
    res.json(user);
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ error: error.message || "Erro ao buscar usuário" });
  }
});
//resumo do usuario
app.get("/users/:id/summary", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        posts: true,
      },
    });

     if (!user) return res.status(404).json({ error: "Usuário não encontrado" });

    const countPosts = user.posts.length;
    return res.status(200).json({
      ...user,
      qntd_posts: countPosts,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.post("/users", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email)
      return res
        .status(400)
        .json({ error: "Campos obrigatórios: name, email" });
    const newUser = await prisma.user.create({ data: { name, email } });
    res.status(201).json(newUser);
  } catch (error) {
    if (error.code === "P2002")
      return res.status(409).json({ error: "E-mail já cadastrado" });
    res.status(500).json({ error: "Erro ao criar usuário" });
  }
});

app.patch("/users/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    const data = {};
    if (req.body.name !== undefined) data.name = req.body.name;
    if (req.body.email !== undefined) data.email = req.body.email;

    const updated = await prisma.user.update({ where: { id }, data });
    res.json(updated);
  } catch (error) {
    if (error.code === "P2025")
      return res.status(404).json({ error: "Usuário não encontrado" });
    if (error.code === "P2002")
      return res.status(409).json({ error: "E-mail já cadastrado" });
    res.status(500).json({ error: "Erro ao atualizar usuário" });
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    await prisma.user.delete({ where: { id } });
    res.json({ message: "Usuário excluído com sucesso" });
  } catch (error) {
    if (error.code === "P2025")
      return res.status(404).json({ error: "Usuário não encontrado" });
    res
      .status(error.status || 500)
      .json({ error: error.message || "Erro ao excluir usuário" });
  }
});

//POSTS

app.get("/posts", async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { id: "asc" },
      include: {
        author: true,
      },
    });
    res.json(posts);
  } catch {
    res.status(500).json({ error: "Erro ao buscar posts" });
  }
});

//pega o total de post
app.get("/posts/count", async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: {
        id: "asc",
      },
    });

    const countPosts = posts.length;
    return res.status(200).json({
      qntd_posts: countPosts,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

//posts recentes
app.get("/posts/recent", async (req, res) => {
  try {
    const { limit } = req.query;
    const recentPosts = await prisma.post.findMany({
      orderBy: {
        id: "desc",
      },
      take: Number(limit),
    });
    return res.status(200).json(recentPosts);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

//pesquisar post por titulo ou conteudo
app.get("/posts/search", async(req, res) => {
  const {q} = req.query
  const posts = await prisma.post.findMany({
    where: {
      OR: [
        {
          title: {
            contains: q
          }
        },
        {
          content: {
            contains: q
          }
        }
      ]
    }
  })

  return res.status(200).json(posts)
})

//dados do autor
app.get("/posts/:id/author", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    const post = await prisma.post.findUnique({
      where: {
        id,
      },
      include: {
        author: true,
      },
    });

    if(!post) {
      return res.status(404).json({message: "Post não encontrado"})
    }

    return res.status(200).json(post);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

app.get("/posts/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    const post = await prisma.post.findUnique({
      where: {
        id,
      },
      include: {
        author: true,
      },
    });
    if (!post) return res.status(404).json({ error: "Post não encontrado" });
    res.json(post);
  } catch (error) {
    res
      .status(error.status || 500)
      .json({ error: error.message || "Erro ao buscar post" });
  }
});

app.post("/posts", async (req, res) => {
  try {
    const { title, content, published, authorId } = req.body;
    if (!title || !authorId)
      return res
        .status(400)
        .json({ error: "Campos obrigatórios: title, published, authorId" });
    const newPost = await prisma.post.create({
      data: { title, content, published, authorId },
    });
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar post" });
  }
});

app.patch("/posts/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    const data = {};
    if (req.body.title !== undefined) data.title = req.body.name;
    data.content = req.body.content;
    if (req.body.published !== undefined) data.published = req.body.published;
    if (req.body.authorId !== undefined) data.content = req.body.authorId;

    const updated = await prisma.post.update({ where: { id }, data });
    res.json(updated);
  } catch (error) {
    if (error.code === "P2025")
      return res.status(404).json({ error: "Post não encontrado" });
    res.status(500).json({ error: "Erro ao atualizar post" });
  }
});

app.delete("/posts/:id", async (req, res) => {
  try {
    const id = parseId(req.params.id);
    await prisma.post.delete({ where: { id } });
    res.json({ message: "Post excluído com sucesso" });
  } catch (error) {
    if (error.code === "P2025")
      return res.status(404).json({ error: "Post não encontrado" });
    res
      .status(error.status || 500)
      .json({ error: error.message || "Erro ao excluir post" });
  }
});

app.listen(PORT, () => {
  console.log(`API em http://localhost:${PORT}`);
});