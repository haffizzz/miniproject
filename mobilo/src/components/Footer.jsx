import img from '../images/logo.png';


const Footer = () => {
  return (
    <footer className="bg-[#334155] text-gray-300">
      <div className="max-w-7xl mx-auto px-1 py-16">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xl">
                <img className='rounded-xl' src={img} alt="Logo" />
              </div>
              <span className="text-2xl font-bold text-white">
                Mobilo
              </span>
            </div>

            <p className="text-sm leading-relaxed">
              Your trusted partner for professional mobile repair services.
              Fast, reliable, and affordable solutions for all your device needs.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6 text-lg">
              <span className="cursor-pointer hover:text-white">f</span>
              <span className="cursor-pointer hover:text-white">𝕏</span>
              <span className="cursor-pointer hover:text-white">in</span>
              <span className="cursor-pointer hover:text-white">◎</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-white cursor-pointer">Our Services</li>
              <li className="hover:text-white cursor-pointer">About Us</li>
              <li className="hover:text-white cursor-pointer">FAQ</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Legal
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-white cursor-pointer">Contact Us</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                ✉️ <span>support@mobilo.com</span>
              </li>
              <li className="flex gap-3 items-start">
                📞 <span>+1 (234) 567-890</span>
              </li>
              <li className="flex gap-3 items-start">
                📍 <span>123 Tech Street, Innovation City, TC 12345</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm">
          © 2025 Mobilo. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
export default Footer;
