import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faLinkedin, faGooglePlusG } from '@fortawesome/free-brands-svg-icons';
import { faRss } from '@fortawesome/free-solid-svg-icons';

export function Footer() {
  return (
    <footer className="site-footer">
      {/* Top Footer */}
      <div className="bg-dark-light text-footer-text py-3 border-t-8 border-footer-border border-b border-[#111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <Image
              src="/images/logo.png"
              alt="Ticket Portal"
              width={100}
              height={30}
              className="h-8 w-auto"
            />
            <p className="text-footer-text/60 text-xs">
              &copy; {new Date().getFullYear()} MYTICKET.COM. ALL RIGHTS RESERVED
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-dark-light text-footer-text py-12 border-t border-[#474747] border-b-8 border-footer-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About */}
            <div>
              <h3 className="text-white font-semibold mb-4 uppercase text-sm">About</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Our Company</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Careers</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Advertising</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Press Room</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Trademarks</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-white font-semibold mb-4 uppercase text-sm">Support and Contact</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Customer Support Contacts</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Feedback</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Help</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Sitemap</Link></li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-white font-semibold mb-4 uppercase text-sm">Stay Connected</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <FontAwesomeIcon icon={faFacebook} className="w-4" /> Facebook
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <FontAwesomeIcon icon={faTwitter} className="w-4" /> Twitter
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <FontAwesomeIcon icon={faLinkedin} className="w-4" /> LinkedIn
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <FontAwesomeIcon icon={faGooglePlusG} className="w-4" /> Google+
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <FontAwesomeIcon icon={faRss} className="w-4" /> RSS
                  </Link>
                </li>
              </ul>
            </div>

            {/* Dashboard */}
            <div>
              <h3 className="text-white font-semibold mb-4 uppercase text-sm">MyTicket Dashboard</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Professional</Link></li>
                <li><Link href="/login" className="text-gray-400 hover:text-white transition-colors text-sm">Subscriber Login</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
