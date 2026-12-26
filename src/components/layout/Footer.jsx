import { FaInstagram } from 'react-icons/fa';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-secondary text-brown py-8 px-4 mt-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
        {/* Logo */}
        <div className="flex flex-row items-center gap-2">
          <img
            src="/favicon.png"
            alt="Design Dazz Logo"
            loading="lazy"
            decoding="async"
            className="w-12 h-12"
          />
          <p className="font-semibold">Design Dazz</p>
        </div>

        {/* Address Info */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="font-semibold">Address</p>
          <p>Sandhya Puppala</p>
          <p>Miyapur, Hyderabad</p>
          <p>Telangana, India - 500049</p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="font-semibold">Contact</p>
          <a href="tel:+917993136717" className="hover:underline">
            +91 799-313-6717
          </a>
          <a href="mailto:hellodesigndazz@gmail.com" className="hover:underline">
            hellodesigndazz@gmail.com
          </a>
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="font-semibold">Follow Us</p>
          <div className="flex flex-row items-center gap-4">
            <a
              href="https://www.instagram.com/design.dazz"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary p-3 rounded-full hover:bg-brown transition-colors duration-300"
              aria-label="Instagram"
            >
              <FaInstagram className="text-white text-lg" />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-12 text-center text-xs text-brown/70">
        © {currentYear} All rights reserved, Powered and secured by Design Dazz.
      </div>
    </footer>
  );
}
