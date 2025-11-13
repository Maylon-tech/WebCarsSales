import { useContext, useEffect, useState } from "react"
import { Container } from "../../components/container"
import { DashboardHeader } from "../../components/panelHeader"

import { FiTrash2 } from "react-icons/fi"
import { collection, getDocs, where, query, deleteDoc, doc } from "firebase/firestore"
import { db, storage } from "../../services/firebaseConnection"
import { ref, deleteObject } from "firebase/storage"
import { AuthContext } from "../../contexts/AuthContext"

interface CarsProps {
   id: string
   name: string
   price: number | string
   year: string
   city: string
   km: string
   uid: string
   images: CarImageProps[]
}

interface CarImageProps {
   name: string
   uid: string
   url: string
}

export default function Dashboard() {

   const [cars, setCars] = useState<CarsProps[]>([])
   const { user } = useContext(AuthContext)

   useEffect(() => {

      function loadCars() {
         
         if(!user?.uid) {
            return
         }

         const carsRef = collection(db, "cars")
         const queryRef = query(carsRef, where("uid", "==", user.uid))
         console.log(queryRef)
         getDocs(queryRef)
            .then((snapshot) => {
              
               const listcars = [] as CarsProps[]
               console.log(snapshot)
               snapshot.forEach( doc => {
                  listcars.push({
                     id: doc.id,
                     name: doc.data().name,
                     year:doc.data().year,
                     km: doc.data().km,
                     city: doc.data().city,
                     price: doc.data().price,
                     images: doc.data().images,
                     uid: doc.data().uid,
                  })
               })         
               setCars(listcars)
               console.log(listcars)
            })
      }
      loadCars()
   }, [user])

   // Function delete car from Dashboard page adn DB
   async function handleDeleteCar(car: CarsProps) {
      const itemCar = car

      const docRef = doc(db, "cars", itemCar.id)
      await deleteDoc(docRef)

      itemCar.images.map( async (image) => {
         const imagePath = `images/${image.uid}/${image.name}`

         const imageRef = ref(storage, imagePath)
         try {
            await deleteObject(imageRef)
            setCars(cars.filter(car => car.id !== itemCar.id))
         }catch(err) {
            console.log("Erro ao deletar imagem.")
         }
      })
   }

   return (
      <Container>
         <DashboardHeader />
         
         <main className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 bg-orange-500">
            {
               cars.map(car => (
                  <section key={car.id} className="w-full bg-white rounded-lg relative">

                     <button 
                        className="absolute top-2 right-2 p-2 bg-white rounded-full"
                        onClick={() => handleDeleteCar(car)}
                     >
                        <FiTrash2 size={24} color="#E73F5D" />  
                     </button>

                     <img 
                        src={car.images[0].url}
                        alt={car.name}
                        className="w-full rounded=lg mb-2 max-h-72" 
                     />
                     <p className="font-bold mt-1 mb-2 px-2">{car.name}</p>

                     <div className="flex flex-col  px-2">
                        <span className="text-zinc-700">
                           Ano {car.year} | {car.km} km
                        </span>
                        <strong className="text-balck font-bold mt-4">R$ {car.price}</strong>
                     </div>

                     <div className="w-full h-px bg-slate-200 my-2"></div>

                     <div className="px-2 pb-2">
                        <span className="text-black">
                           {car.city}
                        </span>
                     </div>
                  </section>
               ))
            }
         </main>
      </Container>
   )
}