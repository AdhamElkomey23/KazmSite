import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-travel-navy text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-travel-teal">Soléi</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Discover Egypt's hidden treasures through immersive experiences that blend luxury with authentic cultural heritage.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-travel-teal transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-travel-teal transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-travel-teal transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Destinations */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Destinations</h4>
            <div className="space-y-2">
              <Link href="/north-coast" className="block text-gray-300 hover:text-travel-teal transition-colors text-sm">
                North Coast
              </Link>
              <Link href="/siwa-sanctuary" className="block text-gray-300 hover:text-travel-teal transition-colors text-sm">
                Siwa Oasis
              </Link>
              <Link href="/hotel/adrere-amellal" className="block text-gray-300 hover:text-travel-teal transition-colors text-sm">
                Adrère Amellal Lodge
              </Link>
              <Link href="/experience/salt-lake-float-therapy" className="block text-gray-300 hover:text-travel-teal transition-colors text-sm">
                Salt Lake Therapy
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-gray-300 hover:text-travel-teal transition-colors text-sm">
                Home
              </Link>
              <Link href="/terms-of-service" className="block text-gray-300 hover:text-travel-teal transition-colors text-sm">
                Terms of Service
              </Link>
              <a href="#" className="block text-gray-300 hover:text-travel-teal transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="block text-gray-300 hover:text-travel-teal transition-colors text-sm">
                Contact Us
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-travel-teal flex-shrink-0" />
                <span className="text-gray-300 text-sm">Cairo, Egypt</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-travel-teal flex-shrink-0" />
                <span className="text-gray-300 text-sm">+20 xxx xxx xxxx</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-travel-teal flex-shrink-0" />
                <a href="mailto:info@solei-travel.com" className="text-gray-300 hover:text-travel-teal transition-colors text-sm">
                  info@solei-travel.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 Soléi Travel. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link href="/terms-of-service" className="hover:text-travel-teal transition-colors">
                Terms
              </Link>
              <a href="#" className="hover:text-travel-teal transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-travel-teal transition-colors">
                Cookies
              </a>
            </div>
          </div>
          
          {/* Travel Digital Era Credit */}
          <div className="flex justify-center mt-8">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-gray-400 text-sm">Powered and Polished by</span>
              <a 
                href="https://traveldigitalera.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-travel-teal via-cyan-400 to-blue-500 text-white font-bold text-sm hover:scale-105 transform transition-all duration-300 hover:shadow-lg hover:shadow-travel-teal/30"
              >
                <span className="relative z-10 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent font-extrabold tracking-wide">
                  Travel Digital Era
                </span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-travel-teal via-cyan-400 to-blue-500 opacity-75 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-travel-teal to-blue-500 opacity-30 group-hover:opacity-50 blur-sm transition-all duration-300"></div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}