"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-brand-dark flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-brand-light rounded-full"></div>
              </div>
              <span className="text-xl font-bold text-brand-black">YourPost</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-brand-black hover:text-brand-dark transition-colors font-medium">
              Home
            </Link>
            <Link href="/templates" className="text-brand-black hover:text-brand-dark transition-colors font-medium">
              Templates
            </Link>
            <a href="#" className="text-brand-black hover:text-brand-dark transition-colors font-medium">
              Pricing
            </a>
            <a href="#" className="text-brand-black hover:text-brand-dark transition-colors font-medium">
              Login
            </a>
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Link href="/templates">
              <Button className="rounded-full font-semibold">
                Try Free Template
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-brand-black hover:text-brand-dark transition-colors font-medium">
                Home
              </Link>
              <Link href="/templates" className="text-brand-black hover:text-brand-dark transition-colors font-medium">
                Templates
              </Link>
              <a href="#" className="text-brand-black hover:text-brand-dark transition-colors font-medium">
                Pricing
              </a>
              <a href="#" className="text-brand-black hover:text-brand-dark transition-colors font-medium">
                Login
              </a>
              <Link href="/templates" className="w-full">
                <Button className="rounded-full font-semibold w-full">
                  Try Free Template
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

