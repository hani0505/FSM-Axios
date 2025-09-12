import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import {useState} from 'react'
import {createPost} from '../services/post'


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

export function AddPost({postSet = {}, userId, onCreated}) {

  const [post, setPost] = useState({title: postSet.title ?? '', content: postSet.content ?? ""})
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  
async  function handlePost(e){
    e.preventDefault()
    try{
        const newPost = await createPost({
            title: post.title,
            content: post.content,
            authorId:   userId ,
           
        })
        console.log(newPost)
        onCreated(newPost)
        setPost({title:'', content: ''})
        handleClose()
    }catch(err){
         alert("Erro ao adicionar post: " + err.message);
    }

}

  return (
    <div>
      <Button onClick={handleOpen}>ADD POST</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
        <form onSubmit={handlePost}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Adicionar post
          </Typography>
            <label htmlFor="">Faça um texto</label>
            <input type="text" placeholder='digite aqui' value={post.title} onChange={(e) => setPost((s) => ({...s, title: e.target.value}))} />


            <label htmlFor="">Digite o conteúdo</label>
            <input type="text" placeholder='digite o conteúdo aqui' value={post.content} onChange={(e) => setPost((s) => ({...s, content: e.target.value}))} />
            

          <button type='submit'>Publicar post</button>
        </form>
        </Box>
      </Modal>
    </div>
  );
}
