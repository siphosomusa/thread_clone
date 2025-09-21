import { useAuth } from "../context/AuthContext"
import { Link } from "react-router-dom"

const Header = () => {
    const {user, logoutUser} = useAuth()
  return (

    <div className="text-center py-2">
        {user ? (
            <div>
                <strong>Hello {user.name}</strong>
                <button 
                    onClick={logoutUser}
                    className="p-2 bg-white text-black border border-black text-sm rounded-xl">
                    Logout
                </button>
            </div>
        ):(
            <Link to="/login"
                className="p-2 bg-white text-black border border-black text-sm rounded-xl">
                Login
            </Link>
        )}
    </div>
  )
}

export default Header