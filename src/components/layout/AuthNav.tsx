'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faSignOutAlt, faChevronDown } from '@fortawesome/free-solid-svg-icons';

interface AuthNavProps {
  isAuthenticated: boolean;
  userName?: string;
  onLogout: () => void;
}

export function AuthNav({ isAuthenticated, userName, onLogout }: AuthNavProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (isAuthenticated) {
    return (
      <ul className="flex items-center">
        <li className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-1 text-top-header-text hover:text-white transition-colors text-xs sm:text-sm"
            aria-expanded={dropdownOpen}
            aria-haspopup="true"
          >
            <FontAwesomeIcon icon={faUser} className="mr-1" />
            {userName || 'Usuario'}
            <FontAwesomeIcon icon={faChevronDown} className={`w-2 h-2 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          {dropdownOpen && (
            <ul className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-border z-50 py-1">
              <li>
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm text-text hover:bg-bg-light hover:text-primary transition-colors"
                  onClick={() => setDropdownOpen(false)}
                >
                  <FontAwesomeIcon icon={faUser} className="mr-2 w-4" />
                  Mi Perfil
                </Link>
              </li>
              <li>
                <Link
                  href="/my-tickets"
                  className="block px-4 py-2 text-sm text-text hover:bg-bg-light hover:text-primary transition-colors"
                  onClick={() => setDropdownOpen(false)}
                >
                  <FontAwesomeIcon icon={faSignOutAlt} className="mr-2 w-4" />
                  Mis Boletas
                </Link>
              </li>
              <li className="border-t border-border my-1" />
              <li>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    onLogout();
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-text hover:bg-bg-light hover:text-primary transition-colors"
                >
                  <FontAwesomeIcon icon={faSignOutAlt} className="mr-2 w-4" />
                  Cerrar Sesión
                </button>
              </li>
            </ul>
          )}
        </li>
      </ul>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/login"
        className="text-primary font-bold text-xs sm:text-sm hover:text-primary-dark transition-colors"
      >
        Iniciar Sesión
      </Link>
      <span className="border-l-2 border-[#b3b3b3] h-4" />
      <Link
        href="/register"
        className="text-[#b3b3b3] text-xs sm:text-sm hover:text-white transition-colors"
      >
        Registrarse
      </Link>
    </div>
  );
}
