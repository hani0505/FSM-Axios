import {api} from '../api'

export async function listarPosts() {
    const {data} = await api.get('/posts')
    return data
}
export async function createPost(payload) {
    const {data} = await api.post('/posts', payload);
    return data
    
}
export async function updatePost(id,payload) {
    const { data } = await api.patch(`/posts/${id}`, payload)
    return data
}
export async function deletePost(id){
    const {data} = await api.delete(`/posts/${id}`)
    return data
}
