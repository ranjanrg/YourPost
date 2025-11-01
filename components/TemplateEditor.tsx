"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Download } from "lucide-react"
import Image from "next/image"
import html2canvas from "html2canvas"
import SahilBloomPreview from "@/components/previews/SahilBloomPreview"
import ProfilePictureCropper from "@/components/ProfilePictureCropper"

interface TemplateEditorProps {
  templateId: string
}

const TemplateEditor = ({ templateId }: TemplateEditorProps) => {
  const [profileImage, setProfileImage] = useState<string>("")
  const [showCropper, setShowCropper] = useState(false)
  const [tempImage, setTempImage] = useState<string>("")
  const [name, setName] = useState("")
  const [username, setUsername] = useState("")
  const [postText, setPostText] = useState("")

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setTempImage(reader.result as string)
        setShowCropper(true)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCropSave = (croppedImage: string) => {
    setProfileImage(croppedImage)
    setShowCropper(false)
    setTempImage("")
  }

  const handleCropCancel = () => {
    setShowCropper(false)
    setTempImage("")
  }

  const handleDownload = async () => {
    const element = document.getElementById('post-preview')
    if (!element) {
      alert('Preview not found. Please fill in all fields.')
      return
    }

    try {
      // Show loading state
      const button = document.querySelector('[data-download-button]') as HTMLButtonElement
      const originalText = button?.textContent
      if (button) {
        button.disabled = true
        button.textContent = 'Processing...'
      }

      // Capture the element as canvas
      const canvas = await html2canvas(element, {
        backgroundColor: '#ffffff',
        scale: 2, // Higher quality
        logging: false,
        useCORS: true,
        allowTaint: true,
      })

      // Convert canvas to blob and download
      canvas.toBlob((blob) => {
        if (!blob) {
          alert('Failed to generate image. Please try again.')
          return
        }

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `social-media-post-${Date.now()}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)

        // Reset button
        if (button && originalText) {
          button.disabled = false
          button.textContent = originalText
        }
      }, 'image/png')
    } catch (error) {
      console.error('Download error:', error)
      alert('Failed to download. Please try again.')
      
      // Reset button
      const button = document.querySelector('[data-download-button]') as HTMLButtonElement
      if (button) {
        button.disabled = false
      }
    }
  }

  return (
    <>
      {showCropper && (
        <ProfilePictureCropper
          image={tempImage}
          onSave={handleCropSave}
          onCancel={handleCropCancel}
        />
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Input Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-2xl font-bold text-brand-black mb-6">Post Details</h2>
          
          <div className="space-y-6">
            {/* Profile Picture Upload */}
            <div>
              <Label htmlFor="profile-picture" className="text-sm font-semibold text-brand-black mb-2 block">
                Profile Picture
              </Label>
              <div className="flex items-center gap-4">
                {profileImage ? (
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-brand-dark">
                    <Image
                      src={profileImage}
                      alt="Profile"
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
                    <Upload className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                <label htmlFor="profile-picture" className="cursor-pointer">
                  <div className="px-4 py-2 bg-brand-dark text-white rounded-full font-semibold hover:bg-brand-dark/90 transition-colors text-sm">
                    Upload Photo
                  </div>
                  <input
                    id="profile-picture"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <p className="text-xs text-brand-gray mt-2">
                Recommended: Square image, at least 400x400px
              </p>
            </div>

            {/* Name Input */}
            <div>
              <Label htmlFor="name" className="text-sm font-semibold text-brand-black mb-2 block">
                Display Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="e.g., Sahil Bloom"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Username Input */}
            <div>
              <Label htmlFor="username" className="text-sm font-semibold text-brand-black mb-2 block">
                Username / Handle
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray">@</span>
                <Input
                  id="username"
                  type="text"
                  placeholder="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-8"
                />
              </div>
            </div>

            {/* Post Text Input */}
            <div>
              <Label htmlFor="post-text" className="text-sm font-semibold text-brand-black mb-2 block">
                Post Content
              </Label>
              <Textarea
                id="post-text"
                placeholder="Write your post content here...&#10;&#10;You can add multiple paragraphs.&#10;&#10;Each line will be formatted automatically."
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                className="w-full min-h-[200px] resize-none"
              />
              <p className="text-xs text-brand-gray mt-2">
                Tip: Separate paragraphs with blank lines for better formatting
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Preview */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-brand-black">Preview</h2>
              <Button
                onClick={handleDownload}
                className="rounded-full font-semibold gap-2"
                disabled={!profileImage || !name || !username || !postText}
                data-download-button
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-center min-h-[500px]">
              {templateId === "sahil-bloom" ? (
                <SahilBloomPreview
                  profileImage={profileImage}
                  name={name}
                  username={username}
                  postText={postText}
                />
              ) : (
                <div className="text-center text-brand-gray">
                  Template preview not available
                </div>
              )}
            </div>

            {(!profileImage || !name || !username || !postText) && (
              <p className="text-xs text-brand-gray text-center mt-4">
                Fill in all the details to see your preview and download
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default TemplateEditor

