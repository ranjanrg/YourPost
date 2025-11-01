"use client"

import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Content */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-brand-black mb-6 leading-tight">
          Create Professional<br />
          Social Media Posts<br />
          <span className="text-brand-dark">in Minutes</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-brand-gray max-w-2xl mx-auto mb-10">
          No design skills needed. Choose a template, add your content, download instantly.
        </p>

        {/* CTA Button */}
        <Link href="/templates">
          <Button size="lg" className="rounded-full text-lg px-8 py-6 h-auto font-semibold shadow-lg hover:shadow-xl transition-shadow">
            Create Your First Post
          </Button>
        </Link>
      </div>
    </section>
  )
}

export default HeroSection

