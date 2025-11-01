"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface Template {
  id: string
  name: string
  description: string
  category: string
}

interface TemplateCardProps {
  template: Template
}

const TemplateCard = ({ template }: TemplateCardProps) => {
  return (
    <div className="group bg-white rounded-xl shadow-2xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-brand-dark/40 max-w-sm mx-auto hover:border-brand-dark relative" style={{ boxShadow: '0 25px 50px -12px rgba(22, 47, 82, 0.3), 0 0 0 1px rgba(22, 47, 82, 0.1)' }}>
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-light/10 via-transparent to-brand-dark/5 pointer-events-none"></div>
      
      {/* Template Preview */}
      <div className="bg-gray-50 p-3 flex items-center justify-center">
        {template.id === "sahil-bloom" && (
          <div className="w-full rounded-lg overflow-hidden shadow-md">
            <Image
              src="/templates/sahil-bloom-template.png"
              alt="Sahil Bloom Template"
              width={400}
              height={600}
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        )}
      </div>

      {/* Template Info */}
      <div className="p-4 border-t border-brand-dark/20 relative bg-white">
        <h3 className="text-base font-bold text-brand-black mb-4">{template.name}</h3>
        
        <Link href={`/templates/${template.id}/edit`}>
          <Button size="sm" className="w-full rounded-full font-semibold text-sm py-2 shadow-md">
            Use This Template
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default TemplateCard

