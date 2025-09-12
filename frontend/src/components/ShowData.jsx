import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { useState, useEffect } from 'react';
import { summary } from '../services/post'; // ajuste o caminho do service

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export function ShowData({ userId }) {
  const [open, setOpen] = useState(false);
  const [userData, setUserData] = useState(null);
  
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  useEffect(() => {
    if (!open) return; // só busca quando o modal abrir
    async function fetchData() {
      try {
        const data = await summary(userId);
        setUserData(data);
      } catch (err) {
        console.error("Erro ao buscar summary do usuário:", err);
      }
    }
    fetchData();
  }, [open, userId]);

  return (
    <div>
      <Button onClick={handleOpen}>Ver sobre o autor</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Dados do Usuário:
          </Typography>

          {userData ? (
            <div>
              <p><strong>ID:</strong> {userData.id}</p>
              <p><strong>Nome:</strong> {userData.name}</p>
              <p><strong>Email:</strong> {userData.email}</p>
              <p><strong>Total de Posts:</strong> {userData.qntd_posts ?? 0}</p>
              {/* Adicione mais campos que o summary retornar */}
            </div>
          ) : (
            <p>Carregando...</p>
          )}
        </Box>
      </Modal>
    </div>
  );
}
