import { useState, useEffect } from "react";
import CardSvg from "../components/ui/CardSvg";


const plants = [
  {
    name: "Aglaonema Plant",
    type: "Indoor Plant",
    image: "/pot_1.png",
  },
  {
    name: "Plantain Lilies",
    type: "Indoor Plant",
    image: "/pot_2.png",
  },
  {
    name: "Agave plant",
    type: "Indoor Plant",
    image: "/pot_3.png",
  },
  {
    name: "Cactus",
    type: "Indoor Plant",
    image: "/pot_4.png",
  },
];

export default function HeroSection(){
  const [currentPlant, setCurrentPlant] = useState(0);
  const plant = plants[currentPlant]
  const DISPLAY_TIME = 4000;
const [progress, setProgress] = useState(0);
useEffect(() => {
  
  setProgress(0);

  const interval = setInterval(() => {
    setProgress((prev) => {
      if (prev >= 100) {
        return 100;
      }

      return prev + 1;
    });
  }, DISPLAY_TIME / 100);

  const timeout = setTimeout(() => {
    handleNext();
  }, DISPLAY_TIME);

  return () => {
    clearInterval(interval);
    clearTimeout(timeout);
  };

}, [currentPlant]);
  const handleNext = ()=>{
     setCurrentPlant((prev) => (prev + 1) % plants.length);
  }
    return <section className="bg-[url('/bg2.jpg')] bg-cover bg-center bg-no-repeat  h-[260vh] pt-[15vh] px-4 text-white">
      <div className=" flex flex-row justify-between">
       <div className="px-4 mt-20">
        <h1 className="font-semibold text-8xl">Earth's Exhale</h1>
        <p className="text-2xl">"Earth Exhale" symbolizes the purity and vitality of the Earth's natural <br></br>environment and its essential role in sustaining life.
        </p>

        <div className="flex flex-row items-center gap-5 mt-4">
            <button className="border-2 border-white px-12 py-2 text-3xl rounded-2xl cursor-pointer hover:text-green-300 hover:border-green-300 hover:-translate-y-0.5">Buy Now</button>
            <div className="border-2 rounded-full p-5 cursor-pointer hover:text-green-300 hover:-translate-y-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                <path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd" />
                </svg>
            </div>
            <p className="handwritten align-middle text-2xl">Live Demo...</p>
        </div>
       </div>

      <div className="relative w-lg h-[624px] mt-20">
      
      {/* SVG Background */}
      <CardSvg className="absolute inset-0 w-full h-full"/>

      {/* Content Layer */}
      <div className="absolute inset-0 z-10 p-6 ">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-120">
          <img src={plant.image} alt={`${plant.name} image`}  className="w-full h-auto"/>
        </div>
        <div className="space-y-2 absolute bottom-1 left-1/2 -translate-x-1/2 -translate-y-24 ">
        <p>{plant.type}</p>
        <h3 className="text-4xl whitespace-nowrap">{plant.name}</h3>
        
        <button className="border-2 border-white px-8 py-2 text-3xl rounded-2xl cursor-pointer hover:text-green-300 hover:border-green-300 hover:-translate-y-0.5">Buy Now</button>
        
        </div>

        <div className="mt-6 flex items-center gap-3 absolute left-1/2 -translate-x-1/2 bottom-12">

          {plants.map((_, index) => (

            <div
              key={index}
              className={`
                relative h-2 overflow-hidden rounded-full
                transition-all duration-500
                ${
                  index === currentPlant
                    ? "w-16 bg-white/20"
                    : "w-2 bg-white/20"
                }
              `}
            >

              {index === currentPlant && (
                <div
                  className="absolute left-0 top-0 h-full bg-green-300"
                  style={{
                    width: `${progress}%`,
                    transition: "width 40ms linear",
                  }}
                />
              )}

            </div>

          ))}

        </div>

        <svg className="absolute z-30 bottom-40  right-0 w-8 h-8 hover:text-green-300 cursor-pointer " onClick={handleNext} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
          <path fill-rule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clip-rule="evenodd" />
        </svg>
      </div>

    </div>
    </div>

    <div>Review</div>
    </section>
}