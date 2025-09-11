import {api} from '../api'

export async function listarPosts() {
    const {data} = await api.get('/posts')
    return data
}
export async function createPost(payload) {
    const {data} = await api.post('/posts', payload);
    return data
    
}
<<<<<<< HEAD
export async function updatePost(id,payload) {
    const { data } = await api.patch(`/posts/${id}`, payload)
    return data
=======
export async function patchPost(id, payload) {
  const { data } = await api.patch(`/posts/${id}`, payload);
  return data;
>>>>>>> 8bf3cf9677bb3bd3cca5586cf0ae2ba6e1f8a04b
}

export async function deletePost(id){
<<<<<<< HEAD
    const {data} = await api.delete(`/posts/${id}`)
    return data
=======
  const { data } = await api.delete(`/posts/${id}`);
  return data;
>>>>>>> 8bf3cf9677bb3bd3cca5586cf0ae2ba6e1f8a04b
}
