import { useState } from "react"
//npx create-react-app my-app --template typescript
type AuthUser = {
    name: string
    email: string
}

export const User = () => {
    // const [user, setUser] = useState<null | AuthUser>(null)
    const [user, setUser] = useState<AuthUser>({} as AuthUser)
    const handleLogin = () => {
       setUser({
        name: 'Vishwas',
        email: 'vishwas.com'
       })
    }
    // const handleLogout = () => {
    //    setUser(null)
    // }
  return (
    <div>
        <button onClick={handleLogin}>Login</button>
        {/* <button onClick={handleLogout}>Logout</button> */}
        <div>User name is {user?.name}</div>
        <div>User email is {user?.email}</div>
    </div>
  )
}
