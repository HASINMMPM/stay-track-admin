import logo from "../../assets/logo.webp";
const Footer = () => {
  return (
    <footer className="bg-tertiary-100 text-primary-700 py-6 px-8 flex flex-col md:flex-row items-center justify-between">
  {/* Logo Section */}
  <div className="flex items-center gap-3 mb-4 md:mb-0">
    <img src={logo} alt="logo" className="h-10 object-contain rounded-full" />
    <span className="font-semibold text-lg">Stay Track</span>
  </div>

  {/* Links Section */}
  <div className="flex gap-6 text-sm md:text-base">
    <a href="/about" className="hover:text-primary-500 duration-300">
      About
    </a>
    <a href="/contact" className="hover:text-primary-500 duration-300">
      Contact
    </a>
    <a href="/privacy" className="hover:text-primary-500 duration-300">
      Privacy Policy
    </a>
    <a href="/terms" className="hover:text-primary-500 duration-300">
      Terms
    </a>
  </div>
</footer>

  )
}

export default Footer