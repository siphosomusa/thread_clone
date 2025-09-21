import { createContext, useState, useEffect, useContext } from "react"
import { useNavigate } from "react-router-dom"

import { account,COLLECTIONS_ID_PROFILES,database, DEV_DB_ID } from "../appwriteConfig"


const AuthContext = createContext()


export const AuthProvider = ({children}) => {

    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)
    const [userProfile, setUserProlfile] = useState(null)

    const navigate = useNavigate()

    useEffect(() =>{
        getUserOnLoad()
    }, [])

    const getUserOnLoad = async () => {
        try{
            let accountDetails = await account.get()
            let profiles = await database.listDocuments(DEV_DB_ID, COLLECTIONS_ID_PROFILES)

            console.log("profiles:", profiles)
            //let profile = await database.getDocument(DEV_DB_ID, COLLECTIONS_ID_PROFILES, COLLECTIONS_ID_PROFILES )

            //accountDetails["profile"] = profile

            console.log(accountDetails)
            setUser(accountDetails)
        } catch(error) {
            setLoading(false)
        }
    }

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

    const logoutUser = async () =>{
        account.deleteSession("cuurent")
        setUser(null),
        navigate("/login")
    }

    const contextData= {
        user,
        loginUser,
        logoutUser,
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