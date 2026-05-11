export default function NavBar() {
  return (
    <nav className="absolute top-0 left-0 z-30 w-full ">
      
      <div className="w-full flex items-center justify-between px-4 py-2">
        
        {/* LEFT — Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="FloraVision logo"
            className="w-12 h-12 object-contain"
          />

          <a
            href="/"
            className="text-3xl font-black  tracking-tight text-white"
          >
            FloraVision.
          </a>
        </div>

        {/* CENTER — Navigation Links */}
        <div className="flex items-center gap-10 ">
          <a
            href="/"
            className="text-white text-lg font-medium hover:text-green-300 transition-colors handwritten"
          >
            Home
          </a>

          <a
            href="/plant-type"
            className="flex items-center gap-2 text-lg font-medium text-white transition-colors hover:text-green-300 handwritten"
            >
            <span className="align-middle handwritten">Plant Type</span>

            <img
                src="/dropper.svg"
                alt=""
                className="w-5 h-5 object-contain align-middle"
            />
            

            </a>

          <a
            href="/more"
            className="text-white text-lg font-medium hover:text-green-300 transition-colors handwritten"
          >
            More
          </a>

          <a
            href="/contact"
            className="text-white text-lg font-medium hover:text-green-300 transition-colors handwritten"
          >
            Contact
          </a>
        </div>

        {/* RIGHT — Icons */}
        <div className="flex items-center gap-5 text-white">
          
        <div className="w-6 h-6 cursor-pointer hover:text-green-300">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
        </div>

          <div className="w-6 h-6 cursor-pointer hover:text-green-300">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>

          </div>

          <div className="w-6 h-6 cursor-pointer hover:text-green-300">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 9h16.5m-10 6.75h10" />
            </svg>
            </div>
          
        </div>

      </div>
    </nav>
  );
}