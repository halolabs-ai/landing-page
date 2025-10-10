"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "./ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60 border-b border-white/5"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Brand text thay cho logo */}
          <Link
            href="/"
            className="flex-shrink-0 text-2xl font-bold text-white hover:text-primary transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-md"
            onClick={() => setIsOpen(false)}
          >
            Hola Labs
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#services" className="text-white hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="#works" className="text-white hover:text-primary transition-colors">
              Works
            </Link>
            
            <Link href="#testimonials" className="text-white hover:text-primary transition-colors">
              Testimonials
            </Link>
            <Link href="https://www.facebook.com/profile.php?id=61581925142079" target="_blank" rel="noopener noreferrer">
            <Button>Contact</Button>
            </Link>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="flex flex-col space-y-4 px-2 pt-2 pb-4">
              <Link
                href="#services"
                className="text-white hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                href="#works"
                className="text-white hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Works
              </Link>
              <Link
                href="#testimonials"
                className="text-white hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Testimonials
              </Link>
              <Link href="https://www.facebook.com/profile.php?id=61581925142079" target="_blank" rel="noopener noreferrer">
              <Button className="w-full">Contact</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
