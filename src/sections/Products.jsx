import CardSvg from "../components/ui/CardSvg";

const products = [
  {
    name: "Aglaonema plant",
    description: "The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care",
    price: "Rs. 300/-",
    image: "/pot_1.png",
  },
  {
    name: "Plantain Lilies",
    description: "Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes,",
    price: "Rs. 380/-",
    image: "/pot_2.png",
  },
  {
    name: "Cactus",
    description: "It is known for their ability to thrive in arid environments",
    price: "Rs. 259/-",
    image: "/pot_3.png",
  },
  {
    name: "Swiss cheese Plant",
    description: "It is a popular tropical houseplant known for its distinctive, perforated leaves",
    price: "Rs. 400/-",
    image: "/pot_4.png",
  },
  {
    name: "Sansevieria plant",
    description: "It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
    price: "Rs. 450/-",
    image: "/pot_5.png",
  },
  {
    name: "Agave plant",
    description: "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.",
    price: "Rs. 359/-",
    image: "/pot_6.png",
  },
];

const testimonials = [
  {
    name: "Shelly Russel",
    review:
      "Just got my hands on some absolutely awesome plants, and I couldn’t be happier!",
    image: "/person_2.jpg",
  },
  {
    name: "Lula Rolfson",
    review:
      "Each one has its own unique charm and personality, and they’ve already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.",
    image: "/person_3.jpg",
  },
  {
    name: "Carol Huels",
    review:
      "It's like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!",
    image: "/person_4.jpg",
  },
];



export default function Products(){
    return <section className="min-h-screen p-4 pb-16 bg-[#1B2316]">
        <div className="relative w-fit p-3 mx-auto my-38">

        <h3 className="text-5xl font-semibold text-white">
        Our Top Selling Plants
        </h3>

        <div className="absolute  right-0 top-2.5 h-8 w-8 border-r-2 border-t-2 border-[#8C8959]" />
        <div className="absolute  bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-[#8C8959]" />


        </div>

        <div className="mt-24 grid grid-cols-3 gap-x-8 gap-y-24 mx-auto w-[98%]">
  
        {products.map((product, index) => (

            <div
            key={index}
            className="relative h-[550px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
            >

            {/* <div className="glass-card-mask"/> */}

            <CardSvg className="absolute inset-0 h-full w-full" />

            
            <div className="absolute inset-0 z-10 p-6">

               
                <div className="absolute -top-16 left-1/2 w-[85%] -translate-x-1/2">
                
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
                />

                </div>

                
                <div className="absolute bottom-8 left-0 w-full px-6 text-white">

                <h3 className="text-3xl font-semibold">
                    {product.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {product.description}
                </p>

                
                <div className="mt-6 flex items-center justify-between px-6">

                    <p className="text-2xl font-semibold">
                    {product.price}
                    </p>

                    <button className="rounded-xl border border-white/20 bg-white/10 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:text-green-300">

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

        ))}

        </div>

        <div className="relative w-fit p-3 mx-auto my-38">

        <h3 className="text-5xl font-semibold text-white">
        Customer Review
        </h3>

        <div className="absolute  right-0 top-2.5 h-8 w-8 border-r-2 border-t-2 border-[#8C8959]" />
        <div className="absolute  bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-[#8C8959]" />


        </div>

  <div className="mt-24 grid grid-cols-3 gap-12">

    {testimonials.map((testimonial, index) => (

      <div
        key={index}
        className="relative h-[300px] w-full"
      >

        

        <CardSvg className="absolute inset-0 h-full w-full" />

        <div className="absolute inset-0 z-10 flex flex-col justify-between p-8">

          <div className="space-y-6">

            <div className="flex items-center gap-4">

              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="h-16 w-16 rounded-full object-cover"
              />

              <div>

                <h4 className="text-2xl font-semibold">
                  {testimonial.name}
                </h4>

                <div className="mt-1 flex items-center text-yellow-300">

                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>

                  <span className="relative">

                    <span className="text-white/20">
                      ★
                    </span>

                    <span className="absolute left-0 top-0 w-1/2 overflow-hidden">
                      ★
                    </span>

                  </span>

                </div>

              </div>

            </div>

            <p className="text-lg leading-relaxed text-white/75">
              {testimonial.review}
            </p>

          </div>

          

        </div>

      </div>

    ))}

  </div>

   <div className="relative w-fit p-3 mx-auto my-38">

        <h3 className="text-5xl font-semibold text-white">
        Our Best o2
        </h3>

        <div className="absolute  right-0 top-2.5 h-8 w-8 border-r-2 border-t-2 border-[#64A825]" />
        <div className="absolute  bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-[#64A825]" />

        

        </div>
        <PlantCarousel/>
       
    </section>
}

import { useEffect, useState } from "react";

const collectionPlants = [
  {
    image: "/pot_1.png",
    title: "We Have Small And Best O2 Plants Collection’s",
    para1:
      'Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.',
    para2:
      "Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.",
  },

  {
    image: "/pot_2.png",
    title: "Fresh Indoor Plants For Better Living",
    para1:
      "Indoor plants improve air quality and create a calming environment for both homes and workspaces.",
    para2:
      "They also reduce stress, increase productivity, and bring a premium natural aesthetic into modern interiors.",
  },

  {
    image: "/pot_3.png",
    title: "Premium Decorative Plant Collection",
    para1:
      "Decorative plants add sophistication and organic texture to minimalist and luxury interiors.",
    para2:
      "They naturally soften spaces while maintaining a clean and elegant visual atmosphere.",
  },

  {
    image: "/pot_4.png",
    title: "Natural Green Energy For Your Space",
    para1:
      "Plants contribute to healthier indoor environments by improving humidity and oxygen balance.",
    para2:
      "A carefully selected plant setup can dramatically improve the emotional tone of a room.",
  },
];

function PlantCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  const currentPlant = collectionPlants[currentSlide];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % collectionPlants.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentSlide(
      (prev) =>
        (prev - 1 + collectionPlants.length) %
        collectionPlants.length
    );
    setProgress(0);
  };

 useEffect(() => {

  const interval = setInterval(() => {

    setProgress((prev) => {

      if (prev >= 100) {
        return 0;
      }

      return prev + 1;
    });

  }, 40);

  return () => clearInterval(interval);

}, []);

useEffect(() => {

  if (progress >= 100) {

    setCurrentSlide((prev) =>
      (prev + 1) % collectionPlants.length
    );

  }

}, [progress]);

  return (
    <div className="mt-40 px-6 text-white">

      <div className="relative mx-auto flex min-h-[460px] w-[80vw]  rounded-[40px] border border-white/20 bg-white/5 p-10 backdrop-blur-xl">

        <div className="relative flex w-1/2  items-center justify-center">

          <div className="absolute " />

          <img
  src={currentPlant.image}
  alt={currentPlant.title}
  className="
    absolute
    z-20
    -top-28
    left-1/2
    w-[135%]
    -translate-x-1/2
    object-contain
    drop-shadow-[0_30px_50px_rgba(0,0,0,0.55)]
    transition-all
    duration-700
  "
/>

        </div>


        <div className="flex flex-1 flex-col justify-center px-12">

          <h2 className="max-w-3xl text-3xl font-semibold leading-tight">
            {currentPlant.title}
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/75">
            {currentPlant.para1}
          </p>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
            {currentPlant.para2}
          </p>

   
          <div className="mt-12 flex items-center justify-between">

    
            <div className="flex items-center gap-6">

              <button className="cta-btn">
                Explore
              </button>

            

            </div>

           
            <div className="flex items-center gap-6">

              <button
                onClick={handlePrev}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all duration-300 hover:border-green-300 hover:text-green-300"
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5 8.25 12l7.5-7.5"
                  />
                </svg>

              </button>

              <p className="text-lg tracking-[0.3em]">

                {String(currentSlide + 1).padStart(2, "0")}
                /
                {String(collectionPlants.length).padStart(2, "0")}

              </p>

              <button
                onClick={handleNext}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-all duration-300 hover:border-green-300 hover:text-green-300"
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>

              </button>

            </div>

          </div>

        </div>

      </div>

    <div className="flex items-center gap-3 w-4xl mx-auto justify-center mt-12">

                {collectionPlants.map((_, index) => (

                  <div
                    key={index}
                    className={`
                      relative overflow-hidden rounded-full transition-all duration-500
                      ${
                        index === currentSlide
                          ? "h-3 w-16 bg-white/20"
                          : "h-3 w-3 bg-white/20"
                      }
                    `}
                  >

                    {index === currentSlide && (

                      <div
                        className="absolute left-0 top-0 h-full rounded-full bg-green-300"
                        style={{
                          width: `${progress}%`,
                          transition: "width 40ms linear",
                        }}
                      />

                    )}

                  </div>

                ))}

    </div>

    </div>
  );
}