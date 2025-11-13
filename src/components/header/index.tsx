
import { Link } from 'react-router-dom'
import Logo from '../../assets/logo.svg'
import { FiUser, FiLogIn } from 'react-icons/fi'
import { useContext } from 'react'
import { AuthContext } from '../../contexts/AuthContext'

export default function Header() {
   const { signed, loadingAuth } = useContext(AuthContext)

   return (
      <div className="w-full flex items-center justify-center h-16 bg-white drop-shadow-md mb-4">
         <header className="w-full max-w-7xl flex justify-between items-center px-4 mx-auto">
            <Link to="/">
               <img 
                  src={Logo} 
                  alt="logo"
               />
            </Link>
            
            {
               !loadingAuth && signed && (
                  <Link to="/dashboard">
                     <div className="border-2 rounded-full p-2 border-gray-900">
                        <FiUser size={24} color="#111" />
                     </div>
                  </Link>
               ) 
            }

            {
               !loadingAuth && !signed && (
                  <Link to="/login">
                     <div className="border-2 rounded-full p-2 border-gray-900">
                        <FiLogIn size={24} color="#111" />
                     </div>
                  </Link>
               ) 
            }
         </header>
      </div>
   )
}