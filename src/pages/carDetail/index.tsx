import { useState, useEffect } from 'react'
import { Container } from '../../components/container'
import { FaWhatsapp } from 'react-icons/fa'
import { useNavigate, useParams } from 'react-router-dom'

import { getDoc, doc } from 'firebase/firestore'
import { db } from '../../services/firebaseConnection'
import { Swiper, SwiperSlide } from 'swiper/react'

interface CarProps {
   id: string
   name: string
   price: number | string
   year: string
   city: string
   km: string
   uid: string
   owner: string
   created: string
   description: string
   whatsapp: string
   model: string
   images: ImagesCarProps[]
}

interface ImagesCarProps {
   uid: string
   name: string
   url: string
}

export default function CarDetails() {
   const [sliderPerView, setSliderPerView] = useState<number>(3)
   const [car, setCar] = useState<CarProps>()
   const { id } = useParams()
   const navigate = useNavigate()

   useEffect(() => {
      async function loadCar() {
         if(!id) { return }

         const docRef = doc(db, "cars", id)
         getDoc(docRef)
            .then((snapshot) => {

               if(!snapshot.data()) {
                  navigate('/not-found')
                  return
               }

               setCar({
                  id: snapshot.id,
                  name: snapshot.data()?.name,
                  year: snapshot.data()?.year,
                  city: snapshot.data()?.city,
                  model: snapshot.data()?.model,
                  uid: snapshot.data()?.uid,
                  description: snapshot.data()?.description,
                  created: snapshot.data()?.created,
                  whatsapp: snapshot.data()?.whatsapp,
                  price: snapshot.data()?.price,
                  km: snapshot.data()?.km,
                  owner: snapshot.data()?.owner,
                  images: snapshot.data()?.images
               })
            })
      }

      loadCar()
   }, [])

   useEffect(() => {
      function handleResize() {
         if(window.innerWidth < 720) {
            setSliderPerView(1)
         } else {
            setSliderPerView(3)
         }
      }
      handleResize()

      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
   }, [])

   return (
      <Container>
         {
            car && (
               <Swiper
                  slidesPerView={sliderPerView}
                  pagination={{ clickable: true }}
                  navigation
               >
                  {
                     car?.images.map( image => (
                        <SwiperSlide key={image.name}>
                           <img 
                              src={image.url} 
                              alt={image.name}
                              className='w-full h-96 object-cover'
                           />
                        </SwiperSlide>
                     ))
                  }
               </Swiper>
            )
         }

         {
            car && (
               <main className="w-full bg-white rounded-lg p-6 my-4">
                  <div className='flex flex-col sm:flex-row mb-4 items-center justify-between'>
                     <h1 className='font-bold text-3xl text-black'>{car?.name}</h1>
                     <h1 className='font-bold text-3xl text-black'>R$ {car?.price}</h1>
                  </div>
                  <p className="">{car?.model}</p>

                  <div className="flex w-full gap-6 my-4">
                     <div className="flex flex-col gap-4">
                        <div>
                           <p>Cidade</p>
                           <strong>{car?.city}</strong>
                        </div>
                        <div>
                           <p>Ano</p>
                           <strong>{car?.year}</strong>
                        </div>
                     </div>

                     <div className="flex flex-col gap-4">
                        <div>
                           <p>KM</p>
                           <strong>{car?.city}</strong>
                        </div>
                     </div>
                  </div>

                  <strong>Descricao:</strong>
                  <p className='mb-4'>{car?.description}</p>

                  <strong>Telefone / Whatsapp</strong>
                  <p>{car?.whatsapp}</p>

                  <a 
                     href={`https://api.whatsapp.com/send?phone=${car?.whatsapp}&text=Ola Mundo`}
                     target="_blank"
                     className="bg-green-500 w-full text-white flex items-center justify-center gap-2 h-11 my-6 text-xl rounded-lg font-medium cursor-pointer">
                     Conversar com vendedor
                     <FaWhatsapp size={26} color='#fff' />
                  </a>
               </main>
            )
         }
      </Container>
   )
}