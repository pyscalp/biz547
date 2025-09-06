import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Link as LinkIcon, Globe } from 'lucide-react';
import { navLinks, socialLinks, contactInfo } from '../utils/constants';

function Footer() {
  return (
    <footer className="bg-primary-dark text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link to="/" className="text-3xl font-bold mb-4">
            Ajat Sudrajat
          </Link>
          <p className="text-sm max-w-xs">
            Membangun solusi digital inovatif untuk kesuksesan bisnis Anda.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `text-white hover:text-primary-light transition-colors duration-200 ${
                      isActive ? 'font-semibold' : ''
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 mb-4">
            <li className="flex items-center gap-2">
              <Mail size={20} />
              <span>{contactInfo.email}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={20} />
              <span>{contactInfo.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={20} />
              <span>{contactInfo.address}</span>
            </li>
          </ul>
          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary-light transition-colors duration-200"
                aria-label={social.name}
              >
                {social.icon === 'Link' ? <LinkIcon size={24} /> : <Globe size={24} />}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Ajat Sudrajat. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;