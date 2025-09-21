import { useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Login = () => {
    const loginForm = useRef(null)

    const {loginUser, user} = useAuth()

    const navigate = useNavigate()

    useEffect(()=>{
        if(user){
            navigate("/")
        }
    },[])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const email = loginForm.current.email.value
        const password = loginForm.current.password.value

        loginUser({email, password})

        if(loginUser){
            navigate("/")
        }else{
            loginUser({email, password})
        }
        
    }

  return (
    <div className="container mx-auto max-w-[600px] border border-[rgba(49,49,49,1)] p-4">
        <form onSubmit={handleSubmit} ref={loginForm}>

            <div className="py-2">
                <label>Email: </label>
                <input required className="w-full bg-gray-700 p-2 rounded-xl" type="email" name="email" />
            </div>
            
            <div className="py-2">   
                <label>Password: </label>
                <input required className="w-full bg-gray-700 p-2 rounded-xl" type="password" name="password" />
            </div>

            <div className="py-2">
                <input className="bg-white text-black py-2 px-4 border border-black rounded-xl" type="submit" name="Login" />
            </div>

            <p>Don't have an account? <Link to="/register" >Register</Link></p>

        </form>
    </div>
  )
}

export default Login