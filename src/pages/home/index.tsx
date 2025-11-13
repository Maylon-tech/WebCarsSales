import { useEffect, useState } from "react"
import { Container } from "../../components/container"

import { db } from "../../services/firebaseConnection"
import { Link } from "react-router-dom"
import { 
   collection,
   query,
   getDocs, 
   orderBy
} from 'firebase/firestore'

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

export default function Home() {
   const [cars, setCars] = useState<CarsProps[]>([])
   const [loadImage, setLoadImage] = useState<string[]>([])

   useEffect(() => {

      async function loadCars() {
         const carsRef = collection(db, "cars")
         const queryRef = query(carsRef, orderBy("created", "desc"))

         getDocs(queryRef)
            .then((snapshot) => {
             
               const listCars = [] as CarsProps[]

               snapshot.forEach( doc => {
                  listCars.push({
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
               setCars(listCars)
            })
      }

      loadCars()
   }, [])

   function handleImageLoad(id: string) {
      setLoadImage((prevImageLoaded) => [...prevImageLoaded, id])
   }

   return (
      <Container>
         <section className="bg-white p-4 rounded-lg w-full max-w-3xl mx-auto flex justify-center items-center max-[360px]:flex-col max-[360px]:items-start gap-2 max-[360px]:gap-5">
            <input 
               type="text" 
               className="w-full border-2 rounded-lgh-9 px-3 outline-none" 
               placeholder="Digite o nome do carro..."
            />

            <button className="bg-red-500 px-8 rounded-lg text-white font-medium text-lg sm:text-lg">
               Buscar
            </button>
         </section>

         <h1 className="font-bold text-center mt-6 text-2xl max-[360px]:text-lg mb-4">Carros novos e usados em todo Brasil</h1>

         <main className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            
            {
               cars.map(car => (
                  <Link key={car.id} to={`/car/${car.id}`} >
                     <section className="w-full bg-white rounded-lg">
                        <div 
                           className="w-full h-72 rounded-lg bg-slate-200"
                           style={{ display: loadImage.includes(car.id) ? "none" : "block"}}
                        />
                        <img 
                           src={car.images[0].url}
                           alt="Carro" 
                           className="w-full rounded-lg mb-2 max-h-72 hover:scale-105 transition-all" 
                           onLoad={() => handleImageLoad(car.id)}
                           style={{ display: loadImage.includes(car.id) ? "block" : "none"}}
                        />
                        <p className="font-bold mt-1 mb-2 px-2">{car.name}</p>

                        <div className="flex flex-col px-2">
                           <span className="text-zinc-700 mb-6">Ano {car.year} - {car.km} km</span>
                           <strong className="text-black font-medium text-xl">R$ {car.price}</strong>
                        </div>

                        <div className="w-full h-px bg-slate-300 my-2"></div>

                        <div className="px-2 pb-2">
                           <span className="text-black">
                              {car.city}
                           </span>
                        </div>
                     </section>
                  </Link>
               ))
            }
         </main>
      </Container>
   )
}