import { Link, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { z } from 'zod'
import { zodResolver } from "@hookform/resolvers/zod"

import { Container } from "../../components/container"
import Logo from '../../assets/logo.svg'
import { Input } from "../../components/input"

import { signInWithEmailAndPassword, signOut } from "firebase/auth"
import { auth } from '../../services/firebaseConnection'
import { useEffect } from "react"

const schema = z.object({
   email: z.string().email("Insira um email valido").nonempty("O campo email e obrigatorio."),
   password: z.string().max(16).min(5).nonempty("O campo senha e obrigatorio."),
})

type FormData = z.infer<typeof schema>

export default function Login() {
   const navigate = useNavigate()

   const { register, handleSubmit, formState: { errors }} = useForm<FormData>({
      resolver: zodResolver(schema),
      mode: "onChange"
   })

   useEffect(() => {
      async function handleLogout() {
         await signOut(auth)
      }

      handleLogout()
   }, [])

   function onSubmit(data: FormData) {
      signInWithEmailAndPassword(auth, data.email, data.password)
      .then((user) => {
         console.log("LOGADO COM SUCESSO!!")
         console.log(user)
         navigate("/dashboard", { replace: true })
      })
      .catch(error => {
         console.log("ERRO AO LOGAR..")      
         console.log(error)
      })
   }

   return (
      <Container>
         <div className="w-full min-h-screen flex justify-center items-center flex-col gap-4">
            <Link to="/" className="mb-6 max-w-sm w-full">
               <img 
                  src={Logo} 
                  alt="logo_login" 
                  className="w-full" />
            </Link>

            <form 
               className="bg-white max-w-xl w-full rounded-lg"
               onSubmit={handleSubmit(onSubmit)}
            >
               <div className="mb-3">
                  <Input
                     type="email"
                     placeholder="E-mail"
                     name="email"
                     error={errors.email?.message}
                     register={register}
                  />
               </div>

               <div className="mb-3">
                  <Input
                     type="password"
                     placeholder="Password"
                     name="password"
                     error={errors.password?.message}
                     register={register}
                  />
               </div>

               <button type="submit" className="bg-zinc-900 w-full rounded-md text-white h-10 font-medium">
                  Acessar
               </button>
            </form>

            <Link to="/register">Ainda nao possui uma conta? Cadastre-se</Link>
         </div>
      </Container>
   )
}