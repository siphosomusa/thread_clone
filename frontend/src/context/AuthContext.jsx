import { createContext, useState, useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom"

import { account } from "../appwriteConfig"


const AuthContext = createContext()


export const AuthProvider = ({children}) => {

    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)

    const navigate = useNavigate()

    useEffect(() =>{
        setLoading(false)
    }, [])

    const loginUser = async (userInfo) => {
        console.log("userInfo:", userInfo)

        try{
            let response = await account.createEmailPasswordSession(
                userInfo.email, 
                userInfo.password
            )

            const accountDetails = await account.get()
            setUser(accountDetails)
            navigate("/")
        }catch(error){
            console.log("Error:", error)
        }
    }

    const contextData= {
        user,
        loginUser,
    }

    return(
        <AuthContext.Provider value={contextData}>
            { loading ? <p>Loading...</p> : children }
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(AuthContext)
}

export default AuthContext;