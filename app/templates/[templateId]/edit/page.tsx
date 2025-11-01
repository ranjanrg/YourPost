"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useParams } from "next/navigation"
import TemplateEditor from "@/components/TemplateEditor"

export default function EditTemplatePage() {
  const params = useParams()
  const templateId = params.templateId as string

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link 
            href="/templates" 
            className="inline-flex items-center gap-2 text-brand-gray hover:text-brand-dark transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Templates</span>
          </Link>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-brand-black mb-2">
            Customize Your Post
          </h1>
          <p className="text-lg text-brand-gray">
            Add your details to create a professional social media post
          </p>
        </div>
      </div>

      {/* Editor */}
      <TemplateEditor templateId={templateId} />
    </main>
  )
}

