"use client"

import React, { useState, useCallback } from "react"
import Cropper from "react-easy-crop"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { X, ZoomIn, ZoomOut } from "lucide-react"
import { Area } from "react-easy-crop"
import { getCroppedImg } from "@/lib/cropImage"

interface ProfilePictureCropperProps {
  image: string
  onSave: (croppedImage: string) => void
  onCancel: () => void
}

export interface CropData {
  scale: number
  x: number
  y: number
  croppedAreaPixels?: Area
}

const ProfilePictureCropper = ({ image, onSave, onCancel }: ProfilePictureCropperProps) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const onCropComplete = useCallback((croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels)
  }, [])

  const handleSave = async () => {
    if (!croppedAreaPixels) return

    try {
      setIsProcessing(true)
      const croppedImage = await getCroppedImg(image, croppedAreaPixels)
      onSave(croppedImage)
    } catch (error) {
      console.error('Error cropping image:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-brand-black">Adjust Profile Picture</h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Left - Cropper Area */}
          <div className="md:col-span-3">
            <div className="relative w-full bg-gray-900 rounded-xl overflow-hidden" style={{ height: '400px' }}>
              <Cropper
                image={image}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>
            <p className="text-xs text-brand-gray text-center mt-2">
              Drag to reposition • Scroll or use slider to zoom
            </p>
          </div>

          {/* Right - Zoom Controls */}
          <div className="flex flex-col justify-center items-center">
            <p className="text-sm font-semibold text-brand-black mb-3">Zoom</p>
            <div className="flex flex-col items-center gap-3">
              <ZoomIn className="w-5 h-5 text-brand-gray" />
              <Slider
                value={[zoom]}
                onValueChange={(value) => setZoom(value[0])}
                min={1}
                max={3}
                step={0.1}
                orientation="vertical"
                className="h-48"
              />
              <ZoomOut className="w-5 h-5 text-brand-gray" />
            </div>
            <div className="text-center mt-2">
              <span className="text-xs text-brand-gray">{zoom.toFixed(1)}x</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
          <Button
            variant="outline"
            onClick={onCancel}
            className="flex-1 rounded-full font-semibold"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isProcessing}
            className="flex-1 rounded-full font-semibold"
          >
            {isProcessing ? 'Processing...' : 'Apply'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ProfilePictureCropper
