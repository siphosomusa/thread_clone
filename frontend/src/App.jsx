import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import Header from "./components/Header"

import Feed from "./pages/Feed"
import Login from "./pages/Login"


function App() {

  return (
    <Router>
      <AuthProvider>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />}/>
        <Route path="/" element={<Feed />}/>
      </Routes>
      </AuthProvider>
    </Router>

  )
}

export default App