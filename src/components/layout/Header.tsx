'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import { AuthNav } from './AuthNav';

interface HeaderProps {
  isAuthenticated: boolean;
  userName?: string;
  onLogout: () => void;
}

export function Header({ isAuthenticated, userName, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Header */}
      <div className="bg-dark text-top-header-text text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-10">
            <div className="flex items-center gap-4">
              <a href="tel:+62274889767" className="text-top-header-text hover:text-white transition-colors text-xs sm:text-sm">
                <FontAwesomeIcon icon={faPhone} className="mr-1" />
                +62274 889767
              </a>
              <a href="mailto:hello@myticket.com" className="text-top-header-text hover:text-white transition-colors text-xs sm:text-sm hidden sm:inline">
                <FontAwesomeIcon icon={faEnvelope} className="mr-1" />
                hello@myticket.com
              </a>
            </div>
            <div className="flex items-center">
              <AuthNav
                isAuthenticated={isAuthenticated}
                userName={userName}
                onLogout={onLogout}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-main-header shadow-[0px_5px_5px_0px_rgba(0,0,0,0.46)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="shrink-0">
              <Link href="/" className="block">
                <Image
                  src="/images/logo.png"
                  alt="Ticket Portal"
                  width={140}
                  height={40}
                  className="h-10 w-auto"
                  priority
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/" className="text-white hover:text-primary transition-colors font-medium text-sm uppercase">
                Home
              </Link>
              <Link href="/events" className="text-white hover:text-primary transition-colors font-medium text-sm uppercase">
                Schedule
              </Link>
              <Link href="/events" className="text-white hover:text-primary transition-colors font-medium text-sm uppercase">
                Concerts
              </Link>
              <Link href="/events" className="text-white hover:text-primary transition-colors font-medium text-sm uppercase">
                Sports
              </Link>
              <Link href="/events" className="text-white hover:text-primary transition-colors font-medium text-sm uppercase">
                Parties
              </Link>
              <Link href="/events" className="text-white hover:text-primary transition-colors font-medium text-sm uppercase">
                Theater
              </Link>
              {isAuthenticated && (
                <Link
                  href="/my-tickets"
                  className="text-white hover:text-primary transition-colors font-medium text-sm uppercase"
                >
                  My Tickets
                </Link>
              )}
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              <FontAwesomeIcon icon={mobileMenuOpen ? faTimes : faBars} size="lg" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-main-header border-t border-border shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
            <Link
              href="/"
              className="text-white hover:text-primary transition-colors font-medium text-sm uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/events"
              className="text-white hover:text-primary transition-colors font-medium text-sm uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Schedule
            </Link>
            <Link
              href="/events"
              className="text-white hover:text-primary transition-colors font-medium text-sm uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Concerts
            </Link>
            <Link
              href="/events"
              className="text-white hover:text-primary transition-colors font-medium text-sm uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sports
            </Link>
            <Link
              href="/events"
              className="text-white hover:text-primary transition-colors font-medium text-sm uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Parties
            </Link>
            <Link
              href="/events"
              className="text-white hover:text-primary transition-colors font-medium text-sm uppercase"
              onClick={() => setMobileMenuOpen(false)}
            >
              Theater
            </Link>
            {isAuthenticated && (
              <Link
                href="/my-tickets"
                className="text-white hover:text-primary transition-colors font-medium text-sm uppercase"
                onClick={() => setMobileMenuOpen(false)}
              >
                My Tickets
              </Link>
            )}
            <hr className="border-border my-2" />
            {isAuthenticated ? (
              <>
                <Link
                  href="/profile"
                  className="text-white hover:text-primary transition-colors font-medium text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Mi Perfil
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="text-left text-white hover:text-primary transition-colors font-medium text-sm"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-primary font-bold hover:text-primary-dark transition-colors font-medium text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Iniciar Sesión
                </Link>
                <Link
                  href="/register"
                  className="text-[#b3b3b3] hover:text-primary transition-colors font-medium text-sm"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Registrarse
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
