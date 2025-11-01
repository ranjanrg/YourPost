"use client"

import React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import TemplateCard from "@/components/TemplateCard"

export default function TemplatesPage() {
  const templates = [
    {
      id: "sahil-bloom",
      name: "Sahil Bloom Posts",
      description: "Clean, motivational quote style perfect for professional insights",
      category: "Quote",
    },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-brand-gray hover:text-brand-dark transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </Link>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-black mb-3">
            Choose Your Template
          </h1>
          <p className="text-lg text-brand-gray max-w-2xl">
            Select a template that fits your content style. Customize it with your own text and branding.
          </p>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {templates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      </div>
    </main>
  )
}

