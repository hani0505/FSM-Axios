import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";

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

export function ModalComponent({ onUpdate, onDelete, posts }) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const patch = {};

  return (
    <div>
      <Button onClick={handleOpen}>Mostrar Posts</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Posts do usuário
          </Typography>
          <Box sx={{ my: 2 }}>
            {posts && posts.length > 0 ? (
              <ul>
                {posts.map((p) => (
                  <li key={p.id}>
                    <strong>{p.title}</strong>: {p.content || "Sem conteúdo"}
                      <Box>
                      <Button onClick={() => onUpdate(p.id, patch)}>
                        Editar Post
                      </Button>
                      <Button onClick={() => onDelete(p.id)}>
                        Excluir Post
                      </Button>
                    </Box>   
                  </li>
                ))}
              </ul>
            ) : (
              <Typography>Nenhum post ainda.</Typography>
            )}
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
