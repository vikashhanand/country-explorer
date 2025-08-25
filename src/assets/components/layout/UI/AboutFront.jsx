import { FaLongArrowAltRight } from "react-icons/fa";
export const AboutFront = ()=>{
  return(
    <main className="bg-gray-900 min-h-screen flex items-center justify-center p-6">
          <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            <div className="text-center md:text-left order-1 md:order-1 gap-3 min-h-screen ">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Discover the World, One Country at a Time
              </h1>
              <p className="text-gray-300 mb-6">
                Search for any country and instantly explore its key details — from its capital, population, and region to its flag and currencies. Learn about the diversity and beauty of nations around the globe with just a few clicks.
              </p>
              <button className="bg-blue-500 text-white px-6 py-3 rounded-full flex items-center hover:bg-blue-600 transition">
                Start Exploring <FaLongArrowAltRight className="ml-2" />
              </button>
            </div>
    
            {/* Right Side: Image */}
            <div className="order-2 md:order-2">
              <img
                src="public/images/WhatsApp Image 2025-08-25 at 03.07.25_2501a5f0.jpg"
                alt="Our Beauty"
                className="w-full h-auto rounded shadow-lg"
              />
            </div>
    
          </div>
        </main>
  )
}