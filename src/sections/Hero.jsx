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
    return <section className="bg-[url('/bg.jpg')] bg-cover bg-center bg-no-repeat  h-[260vh] pt-18 px-4 text-white">
      <div className=" flex flex-row justify-between">
       <div className="px-4 mt-20">
        <h1 className="font-semibold text-8xl">Earth's Exhale</h1>
        <p className="text-2xl">"Earth Exhale" symbolizes the purity and vitality of the Earth's natural <br></br>environment and its essential role in sustaining life.
        </p>

        <div className="flex flex-row items-center gap-5 mt-4">
            <button className="text-3xl cta-btn">Buy Now</button>
            <div className="border-2 rounded-full p-5 cursor-pointer hover:text-green-300 hover:-translate-y-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                <path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd" />
                </svg>
            </div>
            <p className="handwritten align-middle text-2xl">Live Demo...</p>
        </div>
         <div className="w-98 rounded-4xl border border-white/30 bg-white/5 p-4 backdrop-blur-[4px] mt-24">

  
  <div className="flex items-center gap-4">

    
    <img
      src="/person_1.jpg"
      alt="Reviewer profile"
      className="h-14 w-14 rounded-full object-cover"
    />

    
    <div className="flex flex-col">

      <h4 className="text-lg font-semibold text-white">
        Ronnie Hamill
      </h4>

      <div className="flex items-center gap-2">

        <div className="flex items-center text-yellow-300">

    <span>★</span>
    <span>★</span>
    <span>★</span>
    <span>★</span>

    <span className="relative">
      <span className="text-white/30">★</span>

      <span className="absolute left-0 top-0 overflow-hidden w-1/2 text-yellow-300">
        ★
      </span>
    </span>

  </div>

      </div>

    </div>

  </div>

  <div className="mt-4 mb-4">

    <p className="leading-relaxed text-white/80 text-lg">
     I can't express how thrilled I am with my new natural plants! They bring such a fresh and vibrant energy to my home.
    </p>

  </div>
  </div> 
       </div>

      <div className="relative w-lg h-[624px] mt-20 ">
      
      <div
    className="glass-card-mask"/>
      <CardSvg className="absolute inset-0 w-full h-full"/>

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

        <svg className="absolute z-50 bottom-40  right-0 w-8 h-8 hover:text-green-300 cursor-pointer " onClick={handleNext} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" d="M16.28 11.47a.75.75 0 0 1 0 1.06l-7.5 7.5a.75.75 0 0 1-1.06-1.06L14.69 12 7.72 5.03a.75.75 0 0 1 1.06-1.06l7.5 7.5Z" clipRule="evenodd" />
        </svg>
      </div>

    </div>

      

    </div>

    

  <div>
    <div className="relative w-fit p-3 mx-auto">

  <h3 className="text-5xl font-semibold text-white">
    Our Trendy Plants
  </h3>

  <div className="absolute  right-0 top-2.5 h-8 w-8 border-r-2 border-t-2 border-[#8C8959]" />
  <div className="absolute  bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-[#8C8959]" />


    </div>
    
    <div className="mx-auto flex max-w-6xl items-center gap-12 rounded-[40px] border border-white/20 bg-white/5 p-8 backdrop-blur-md mt-36">


 <div className="relative w-1/2 min-h-78">
  <img
    src="/pot_2.png"
    alt={plants[1].name}
    className="absolute z-10 -top-38 left-1/3 w-[115%] -translate-x-1/2 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
  />

</div>

 
  <div className="flex flex-1 flex-col space-y-6">

    

    <h3 className="max-w-xl text-4xl font-semibold leading-tight">
      For Your Desk Decorations
    </h3>

    
    <p className="max-w-2xl text-lg leading-relaxed text-white/75">
      I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!
    </p>

    <p className="text-3xl font-semibold ">
        Rs. 599/-
      </p>
    
    <div className="flex items-center gap-6">

      

      
      <div className="flex items-center gap-4">

        <button className="cta-btn">
          Explore
        </button>

        <button className=" cta-btn rounded-lg p-2">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
            />
          </svg>

        </button>

      </div>

    </div>

  </div>

</div>
    <div className="mx-auto flex flex-row-reverse max-w-6xl items-center gap-12 rounded-[40px] border border-white/20 bg-white/5 p-8 backdrop-blur-md mt-36">


 <div className="relative w-1/2 min-h-78">
  <img
    src="/pot_3.png"
    alt={plants[2].name}
    className="absolute z-10 -top-38 left-18 w-[115%]  object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
  />

</div>

 
  <div className="flex flex-1 flex-col space-y-6">

    

    <h3 className="max-w-xl text-4xl font-semibold leading-tight">
      For Your Desk Decorations
    </h3>

    
    <p className="max-w-2xl text-lg leading-relaxed text-white/75">
      The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming
    </p>

    <p className="text-3xl font-semibold ">
        Rs. 399/-
      </p>
    
    <div className="flex items-center gap-6">

      

      
      <div className="flex items-center gap-4">

        <button className="cta-btn">
          Explore
        </button>

        <button className=" cta-btn rounded-lg p-2">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
            />
          </svg>

        </button>

      </div>

    </div>

  </div>

</div>
    
  </div>
    </section>
}