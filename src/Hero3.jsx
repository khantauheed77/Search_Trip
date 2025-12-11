import React from 'react'

function Hero3() {
    return (
        <div className="relative w-full min-h-screen mt-0 py-20" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8a2FzaG1pcnxlbnwwfHwwfHx8MA%3D%3D)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
            <div className="absolute inset-0 bg-black/30"></div>
            
            <div className="relative z-10 text-center mb-16">
                <h2 className="text-5xl font-bold text-white mb-4">
                    Experience Kashmir
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-4"></div>
                <p className="text-xl text-white/90 max-w-2xl mx-auto">Watch the beauty of Kashmir come alive</p>
            </div>
            
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-8 lg:px-20">
            <video
                src="https://media.istockphoto.com/id/2150565469/video/beautiful-colorful-flowers-tuliping-in-april-month.mp4?s=mp4-640x640-is&k=20&c=XntnCvvEvVaCebXNdtapfdnTGWI_3tUhwUWBtGnvDTA="
                 autoPlay 
                 loop 
                 muted
                className="w-full h-48 sm:h-56 lg:h-64 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 object-cover"
            ></video>

            <video
                src="https://media.istockphoto.com/id/2151703309/video/srinagar-dal-lake-from-drone-jammu-and-kashmir-india-from-the-air.mp4?s=mp4-640x640-is&k=20&c=PfogLOCfS7Ft0OLxg-ZwzW7agHG2Lc-58FiqQe7jmyw="
                autoPlay 
                loop
                muted
                className="w-full h-48 sm:h-56 lg:h-64 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 object-cover"
            ></video>

            <video
                src="https://media.istockphoto.com/id/2180949957/video/aru-valley-pahalgam.mp4?s=mp4-640x640-is&k=20&c=uWMAfH3Cec63pgGexyRlSZirPrYOMKS2rI_tipxMEKM="
                autoPlay 
                loop
                muted
                className="w-full h-48 sm:h-56 lg:h-64 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 object-cover"
            ></video>

            <video
                src="https://media.istockphoto.com/id/2047082644/video/gondola-lift-gulmarg-cable-car-going-up-in-the-snowy-mountain-wide-shot.mp4?s=mp4-640x640-is&k=20&c=SgydYS6b7nRVuWVr73oUGle3yol_g1bpT7mqhLsK-go="
                autoPlay 
                loop
                muted
                className="w-full h-48 sm:h-56 lg:h-64 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 object-cover"
            ></video>

             <video
                src="https://www.pexels.com/download/video/13750318/"
                autoPlay 
                loop
                muted
                className="w-full h-48 sm:h-56 lg:h-64 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 object-cover"
            ></video>

            <video
                src="https://www.pexels.com/download/video/16026024/"
                autoPlay 
                loop
                muted
                className="w-full h-48 sm:h-56 lg:h-64 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 object-cover"
            ></video>
            </div>
        </div>
    )
}

export default Hero3
