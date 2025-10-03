import { useState } from "react"
import { useContext } from "react"
import { UserContext } from "./UserContext"


export const User = () => {
    // const [user, setUser] = useState<null | AuthUser>(null)
    const userContext = useContext(UserContext)
    const handleLogin = () => {
        // if(userContext){
            userContext.setUser({
                name:'vishwas',
                email: 'vishwas@gmail.com'
            })
      

    }
    const handleLogout = () => {
        // if(userContext){
            userContext.setUser(null)
        // }

    }
  return (
    <div>
        <button onClick={handleLogin}>Login</button>
        <button onClick={handleLogout}>Logout</button>
        <div>User name is {userContext?.user?.name}</div>
        <div>User email is {userContext?.user?.email}</div>
    </div>
  )
}