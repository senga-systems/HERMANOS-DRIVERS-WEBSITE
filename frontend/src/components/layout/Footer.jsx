import React from 'react';
import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#070c32] text-white pt-14 pb-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-4 space-y-3">
            <Link to="/" className="text-left focus:outline-none active:scale-95 transition-transform inline-block">
              <Logo />
            </Link>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-xs pt-1">
              Hermanos Drivers - Your Journey is Our Responsibility!
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://www.facebook.com/6th.Mw"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#f19e02] hover:text-[#070c32] text-gray-300 flex items-center justify-center transition-colors text-xs active:scale-95 transition-transform"
                aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="#twitter"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#f19e02] hover:text-[#070c32] text-gray-300 flex items-center justify-center transition-colors text-xs active:scale-95 transition-transform"
                aria-label="Twitter / X"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="#linkedin"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#f19e02] hover:text-[#070c32] text-gray-300 flex items-center justify-center transition-colors text-xs active:scale-95 transition-transform"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="#youtube"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#f19e02] hover:text-[#070c32] text-gray-300 flex items-center justify-center transition-colors text-xs active:scale-95 transition-transform"
                aria-label="YouTube"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><Link to="/" className="hover:text-[#f19e02] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#f19e02] transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-[#f19e02] transition-colors">Services</Link></li>
              <li><Link to="/team" className="hover:text-[#f19e02] transition-colors">Our Team</Link></li>
              <li><Link to="/location" className="hover:text-[#f19e02] transition-colors">Location</Link></li>
              <li><Link to="/contact" className="hover:text-[#f19e02] transition-colors">Contact</Link></li>
              <li><Link to="/quote" className="text-[#f19e02] hover:underline transition-colors font-semibold">Get a Quote</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Our Services</h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li><Link to="/services" className="hover:text-[#f19e02] transition-colors">Vehicle Delivery</Link></li>
              <li><Link to="/services" className="hover:text-[#f19e02] transition-colors">Long Distance Trips</Link></li>
              <li><Link to="/services" className="hover:text-[#f19e02] transition-colors">Personal & Private Driving</Link></li>
              <li><Link to="/services" className="hover:text-[#f19e02] transition-colors">Vehicle Collection</Link></li>
            </ul>
          </div>

          <div id="location" className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Location</h4>
            <ul className="space-y-1.5 text-xs text-gray-300">
              <li>Lilongwe</li>
              <li>Blantyre</li>
              <li>Mzuzu</li>
              <li className="pt-1 text-[#f19e02] text-[11px] font-semibold">+ Dar es Salaam Route</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400 gap-3">
          <p>© 2024 Hermanos Group. All Rights Reserved.</p>
          <div className="flex items-center space-x-4">
            <a href="#privacy" className="hover:text-gray-200 transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#terms" className="hover:text-gray-200 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
