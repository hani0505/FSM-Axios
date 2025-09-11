import {api} from '../api'

export async function listarPost() {
    const {data} = await api.get('/posts')
    return data
}
export async function createPost(payload) {
    const {data} = await api.post('/posts', payload);
    return data
    
}
export async function patchPost(id, payload) {
  const { data } = await api.patch(`/posts/${id}`, payload);
  return data;
}

export async function deletePost(id){
  const { data } = await api.delete(`/posts/${id}`);
  return data;
}
