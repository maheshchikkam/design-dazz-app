import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram } from 'react-icons/fa';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Contact() {
  useDocumentTitle('Contact');

  return (
    <div className="min-h-screen bg-secondary">
      <div className="container mx-auto px-4 py-8 md:py-16">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">Get In Touch</h1>
          <p className="text-brown text-lg md:text-xl max-w-2xl mx-auto">
            Ready to transform your space? Let's discuss your interior design project and bring your
            vision to life.
          </p>
        </div>

        {/* Main Content - Centered Section & Centered Items */}
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-full max-w-md mx-auto text-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">
                  Contact Information
                </h2>

                {/* Contact Items */}
                <div className="space-y-8 text-center">
                  {/* Phone */}
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-primary p-3 rounded-full shrink-0">
                      <FaPhone className="text-white text-lg" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brown text-lg">Phone</h3>
                      <a
                        href="tel:+917993136717"
                        className="text-brown hover:text-primary hover:underline"
                      >
                        +91 799-313-6717
                      </a>
                      <p className="text-brown/80 text-sm">Available Mon-Sat, 9 AM - 6 PM</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-primary p-3 rounded-full shrink-0">
                      <FaEnvelope className="text-white text-lg" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brown text-lg">Email</h3>
                      <a
                        href="mailto:hellodesigndazz@gmail.com"
                        className="text-brown hover:text-primary hover:underline break-all"
                      >
                        hellodesigndazz@gmail.com
                      </a>
                      <p className="text-brown/80 text-sm">We'll respond within 24 hours</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-primary p-3 rounded-full shrink-0">
                      <FaMapMarkerAlt className="text-white text-lg" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brown text-lg">Studio Address</h3>
                      <p className="text-brown">Miyapur, Hyderabad</p>
                      <p className="text-brown">Telangana, India - 500049</p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex flex-col items-center space-y-2">
                    <div className="bg-primary p-3 rounded-full shrink-0">
                      <FaClock className="text-white text-lg" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brown text-lg">Business Hours</h3>
                      <p className="text-brown">Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p className="text-brown">Saturday: 10:00 AM - 4:00 PM</p>
                      <p className="text-brown">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-primary mb-4">Follow Us</h3>
                <div className="flex justify-center space-x-4">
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
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-16 text-center">
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
            <h3 className="text-xl md:text-2xl font-bold text-primary mb-4">What Happens Next?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="text-center">
                <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  1
                </div>
                <h4 className="font-semibold text-brown mb-2">Initial Consultation</h4>
                <p className="text-brown text-sm">
                  We'll discuss your vision, needs, and project scope
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  2
                </div>
                <h4 className="font-semibold text-brown mb-2">Design Proposal</h4>
                <p className="text-brown text-sm">
                  Receive a detailed proposal with timeline and budget
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                  3
                </div>
                <h4 className="font-semibold text-brown mb-2">Project Kickoff</h4>
                <p className="text-brown text-sm">
                  Begin transforming your space into something extraordinary
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
