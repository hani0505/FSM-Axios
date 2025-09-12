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

export async function countPost(){
  const {data} = await api.get("/posts/count")
  return data.qntd_posts
}

export async function countUser(){
  const {data} = await api.get('/users/count')
  return data.qntd_users
}

export async function UserRecents(limit = 5){
  const {data} = await api.get(`users/recent?limit=${limit}`)
  return data
}

export async function topUser(){
  const {data} = await api.get('/users/stats/top-user')
  return data
}
export async function summary(userId){
  const {data} = await api.get(`/users/${userId}/summary`)
  return data
}
export async function dataAuthor(){
  const {data} = await api.get("/posts/:id/author")
  return data
}

export async function searchPost(query) {
  const { data } = await api.get(`/posts/search?q=${encodeURIComponent(query)}`);
  return data;
}
export async function recentPost(limit = 5){
  const { data } = await api.get(`/posts/recent?limit=${limit}`)
  return data
}