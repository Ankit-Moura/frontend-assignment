export default function Footer(){
    return <footer className=" bg-[#1B2316]  px-8 py-16 pt-40 text-white">

  <div className="mx-auto flex max-w-7xl justify-between gap-16">


    <div className="max-w-md">

      <div className="flex items-center gap-4">

        <img
          src="/logo.png"
          alt="FloraVision logo"
          className="h-14 w-14 object-contain"
        />

        <h3 className="text-4xl font-black">
          FloraVision.
        </h3>

      </div>

      <p className="mt-8 text-lg leading-relaxed text-white/70">
        "From lush indoor greens to vibrant outdoor blooms,
        our plants are crafted to thrive and elevate your
        living environment."
      </p>

    </div>


    <div>

      <h4 className="text-3xl font-semibold">
        Quick Links
      </h4>

      <div className="mt-8 flex flex-col gap-5 text-lg text-white/75">

        <a
          href="/"
          className="w-fit border-b border-transparent transition-all duration-300 hover:border-green-300 hover:text-green-300 underline"
        >
          Home
        </a>

        <a
          href="/plants"
          className="w-fit border-b border-transparent transition-all duration-300 hover:border-green-300 hover:text-green-300 underline"
        >
          Type Of Plants
        </a>

        <a
          href="/contact"
          className="w-fit border-b border-transparent transition-all duration-300 hover:border-green-300 hover:text-green-300 underline"
        >
          Contact
        </a>

        <a
          href="/privacy"
          className="w-fit border-b border-transparent transition-all duration-300 hover:border-green-300 hover:text-green-300 underline"
        >
          Privacy
        </a>

      </div>

    </div>


    <div className="w-full max-w-md">

      <h4 className="text-3xl font-semibold">
        For Every Update
      </h4>

      <div className="relative mt-10">

        <input
          type="email"
          placeholder="Enter your email..."
          className="
            w-full rounded-2xl border border-white/20
            bg-white/5 px-6 py-5 pr-40 text-lg
            text-white outline-none backdrop-blur-md
            placeholder:text-white/40
            focus:border-green-300
          "
        />

        <button
          className="
            absolute right-3 top-1/2
            -translate-y-1/2
            rounded-xl border border-white
            bg-white px-6 py-3
            text-lg font-medium text-black
            transition-all duration-300
          "
        >
          Subscribe
        </button>

      </div>

    </div>

  </div>

  <div className="flex flex-row justify-between items-center max-w-[80vw] my-8 mx-auto">
    <div className="font-extrabold flex flex-row justify-around w-1/5"><p>FB</p>
    <p>TW</p>
    <p>LI</p></div>

    <p>FloraVision © all right reserve</p>
  </div>

</footer>
}