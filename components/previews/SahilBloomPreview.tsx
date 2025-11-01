"use client"

import React from "react"
import Image from "next/image"

interface SahilBloomPreviewProps {
  profileImage: string
  name: string
  username: string
  postText: string
}

// Verification Badge Component (like Instagram/X)
const VerifiedBadge = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z" fill="#1D9BF0"/>
  </svg>
)

const SahilBloomPreview = ({ profileImage, name, username, postText }: SahilBloomPreviewProps) => {
  // Split text into paragraphs
  const paragraphs = postText.split('\n').filter(p => p.trim() !== '')

  const getInitials = (name: string) => {
    if (!name) return "?"
    const parts = name.split(' ')
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase()
    }
    return name[0].toUpperCase()
  }

  return (
    <div id="post-preview" className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-black px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {profileImage ? (
            <div className="w-8 h-8 rounded-full overflow-hidden relative bg-gray-100">
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white text-xs font-bold">
              {getInitials(name)}
            </div>
          )}
          <div className="flex items-center gap-1">
            <span className="text-white font-semibold text-sm">{username || "username"}</span>
            <VerifiedBadge className="w-4 h-4" />
          </div>
        </div>
        <div className="text-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="5" r="1.5" fill="currentColor"/>
            <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
            <circle cx="12" cy="19" r="1.5" fill="currentColor"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white px-6 py-8">
        {/* Profile Section */}
        <div className="flex items-center gap-4 mb-6">
          {profileImage ? (
            <div className="w-16 h-16 rounded-full overflow-hidden relative bg-gray-100">
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white text-xl font-bold">
              {getInitials(name)}
            </div>
          )}
          <div>
            <div className="flex items-center gap-1 mb-1">
              <span className="font-bold text-lg text-gray-900">{name || "Your Name"}</span>
              <VerifiedBadge className="w-5 h-5" />
            </div>
            <span className="text-gray-500 text-sm">@{username || "username"}</span>
          </div>
        </div>

        {/* Post Content */}
        <div className="space-y-4 text-gray-900">
          {paragraphs.length > 0 ? (
            paragraphs.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed">
                {paragraph}
              </p>
            ))
          ) : (
            <p className="text-base leading-relaxed text-gray-400 italic">
              Your post content will appear here...
            </p>
          )}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="bg-black px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </div>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7"/>
          <rect x="14" y="3" width="7" height="7"/>
          <rect x="14" y="14" width="7" height="7"/>
          <rect x="3" y="14" width="7" height="7"/>
        </svg>
      </div>
    </div>
  )
}

export default SahilBloomPreview

