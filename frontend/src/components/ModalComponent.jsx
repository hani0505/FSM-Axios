import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import { patchPost } from "../services/post"; // certifique-se que services/post exporte exatamente `patchPost`

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export function ModalComponent({ posts = [], onUpdatePost , onDelete}) {
  const [open, setOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState(null);
  const [newContent, setNewContent] = React.useState("");

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
    setNewContent("");
  };

  async function handleSave(id) {
    try {
      const res = await patchPost(id, { content: newContent });
      
      const updated = res?.data ?? res;
      if (onUpdatePost) onUpdatePost(updated);
      setEditingId(null);
      setNewContent("");
    } catch (err) {
      console.error("Erro ao editar:", err);
      alert("Erro ao salvar post: " + (err?.message || err));
    }
  }

  return (
    <div>
      <Button onClick={handleOpen}>Mostrar Posts</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="posts-modal-title"
        aria-describedby="posts-modal-desc"
      >
        <Box sx={style}>
          <Typography id="posts-modal-title" variant="h6" component="h2">
            Posts do usuário
          </Typography>

          {posts && posts.length > 0 ? (
            <ul style={{ paddingLeft: 16 }}>
              {posts.map((p) => (
                <li key={p.id} style={{ marginBottom: 12 }}>
                  <strong>{p.title}</strong>:{" "}
                  {/* entra quando está em modo edição */}
                  {editingId === p.id ? (
                    <>
                      <TextField
                        value={newContent}
                        onChange={(e) => setNewContent(e.target.value)}
                        fullWidth
                        size="small"
                        multiline
                        minRows={2}
                      />
                      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                        <Button
                          variant="contained"
                          size="small"
                          onClick={() => handleSave(p.id)}
                        >
                          Salvar
                        </Button>
                        <Button
                          size="small"
                          onClick={() => {
                            setEditingId(null);
                            setNewContent("");
                          }}
                        >
                          Cancelar
                        </Button>
                      </div>
                    </>
                  ) :
                  // modo padrão
                  (
                    <>
                      <div style={{ whiteSpace: "pre-wrap", marginTop: 6 }}>
                        {p.content || "Sem conteúdo"}
                      </div>
                      <Button
                        size="small"
                        sx={{ ml: 1 }}
                        onClick={() => {
                          setEditingId(p.id);
                          setNewContent(p.content || "");
                        }}
                      >
                        Editar
                      </Button>
                      <Button onClick={() => onDelete(p.id)}>deletar</Button>
                    </>
                  )}

                  <div>
                    <small>
                      Criado:{" "}
                      {p.createdAt
                        ? new Date(p.createdAt).toLocaleString("pt-BR", {
                            dateStyle: "short",
                            timeStyle: "short",
                          })
                        : "—"}
                     
                    </small>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <Typography id="posts-modal-desc">Nenhum post ainda.</Typography>
          )}
        </Box>
      </Modal>
    </div>
  );
}
