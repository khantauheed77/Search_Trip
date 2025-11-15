import React from 'react'
import { DirectionAwareHover } from './components/ui/direction-aware-hover'

const Hero2 = () => {
  return (
    <div className="relative w-full min-h-screen mt-0" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8a2FzaG1pcnxlbnwwfHwwfHx8MA%3D%3D)', backgroundSize: 'cover', backgroundPosition: 'center'}}>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-wrap gap-4 justify-center items-start pt-16 pb-16">
        <DirectionAwareHover
          imageUrl="https://images.unsplash.com/photo-1649794759593-ad80231b7b7c?q=80&w=1170&auto=format&fit=crop"
          className="w-[300px] md:w-[400px]"
        >
          <div className="flex flex-col items-center gap-3">
            <p className="text-white text-2xl font-semibold">Gulmarg</p>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold">
              Plan Your Trip
            </button>
          </div>
        </DirectionAwareHover>

        <DirectionAwareHover
          imageUrl="https://images.unsplash.com/photo-1674108886859-3f968080f012?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          className="w-[300px] md:w-[400px]"
        >
          <div className="flex flex-col items-center gap-3">
            <p className="text-white text-2xl font-semibold">Sonmarg </p>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold">
              Plan Your Trip
            </button>
          </div>
        </DirectionAwareHover>

        <DirectionAwareHover
          imageUrl="https://images.unsplash.com/photo-1646204892016-711ed35535ec?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          className="w-[300px] md:w-[400px]"
        >
          <div className="flex flex-col items-center gap-3">
            <p className="text-white text-2xl font-semibold">Pahalgam </p>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold">
              Plan Your Trip
            </button>
          </div>
        </DirectionAwareHover>

         <DirectionAwareHover
          imageUrl="https://images.unsplash.com/photo-1648471745757-9037236cea03?q=80&w=754&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          className="w-[300px] md:w-[400px]"
        >
          <div className="flex flex-col items-center gap-3">
            <p className="text-white text-2xl font-semibold">Dal Lake</p>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold">
              Plan Your Trip
            </button>
          </div>
        </DirectionAwareHover>

         <DirectionAwareHover
          imageUrl="https://www.dailyexcelsior.com/wp-content/uploads/2022/05/2-5.jpg"
          className="w-[300px] md:w-[400px]"
        >
          <div className="flex flex-col items-center gap-3">
            <p className="text-white text-2xl font-semibold">Mughal Garden</p>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold">
              Plan Your Trip
            </button>
          </div>
        </DirectionAwareHover>

         <DirectionAwareHover
          imageUrl="https://www.hindustantimes.com/ht-img/img/2023/04/07/1600x900/Tourists-pose-for-a-picture-at-the-Tulip-Garden-in_1680890033015.jpg"
          className="w-[300px] md:w-[400px]"
        >
          <div className="flex flex-col items-center gap-3">
            <p className="text-white text-2xl font-semibold">Tulip Garden</p>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold">
              Plan Your Trip
            </button>
          </div>
        </DirectionAwareHover>

        <DirectionAwareHover
          imageUrl="https://i.pinimg.com/736x/35/af/3c/35af3cf706360d85a46429dc9621f7dd.jpg"
          className="w-[300px] md:w-[400px]"
        >
          <div className="flex flex-col items-center gap-3">
            <p className="text-white text-2xl font-semibold">Doodhpathri</p>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold">
              Plan Your Trip
            </button>
          </div>
        </DirectionAwareHover>

        <DirectionAwareHover
          imageUrl="https://i.pinimg.com/736x/b6/99/99/b69999719768b5c6e1dd687dbd279bc7.jpg"
          className="w-[300px] md:w-[400px]"
        >
          <div className="flex flex-col items-center gap-3">
            <p className="text-white text-2xl font-semibold">Yusmarg</p>
            <button className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold">
              Plan Your Trip
            </button>
          </div>
        </DirectionAwareHover>

        

        

      </div>

    </div>
  )
}

export default Hero2
