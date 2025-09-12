import {useState ,useEffect } from "react"
import {topUser,UserRecents,recentPost} from '../services/post'


export function LastUser(){

    const [lastUser, setLastUser] = useState([])
    const [lastpost, setLastpost] = useState([])
    const [topUuser, setTopUuser] = useState({})

    useEffect(() => {
        async function lastName() {
        try{
            const usuarios = await UserRecents(5)
            const post = await recentPost(5)
            const top = await topUser()



            setTopUuser(top)
            setLastUser(usuarios)
            setLastpost(post)
        }catch(err){
            console.log(err)
        }
        }
        lastName()
    }, [])
    return(
        <div style={{ display: "grid", gap: 8, gridTemplateColumns: "1fr 1fr auto" }}>
            <div>
                <h2>
                últimos usuários
                </h2>
                <ul>
                {lastUser.map((u) => (
                <li key={u.id}>{u.name} ({u.email})</li>
                ))}

                </ul>

            </div>
            <div> 
                <h2>últimos posts</h2>
                <ul>
                {lastpost.map((u) => (
                    <li key={u.id}>{u.title}</li>
                ))}
                </ul>
            </div>
            <div>
            <h2>resumo dos usuários</h2>
                <p>dado ficticio</p>
                <p>dado ficticio</p>
            </div>
                        <div>
            <h2>Usuários com mais posts</h2>
            <ul>
                {topUuser && topUuser.id ? (
                    <li key={topUuser.id}>{topUuser.name} - {topUuser.posts?.length ?? 0}</li>
                ): (
                    <p>nenhum</p>
                )}
            </ul>
            </div>
        </div>
    )
}