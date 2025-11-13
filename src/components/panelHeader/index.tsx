import { signOut } from "firebase/auth"
import { auth } from '../../services/firebaseConnection'
import { Link } from "react-router-dom";


export function DashboardHeader() {


   async function handleLogOut() {
      await signOut(auth)
   }

   return (
      <div className="w-full items-center flex h-10 bg-red-500 rounded-lg text-white max-[360px]:text-[12px] font-bold gap-4 px-4 mb-4">
         <Link to="/dashboard">Dashboard</Link>
         <Link to="/dashboard/new">Cadastrar carro</Link>

         <button 
            className="ml-auto font-bold" 
            onClick={handleLogOut}
         >
            Sair da conta
         </button>
      </div>
   )
}