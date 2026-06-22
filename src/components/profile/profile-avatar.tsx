"use client";

import { useRef, useState } from "react";
import { Camera, User } from "lucide-react";
import { cn } from "@/lib/utils";

type ProfileAvatarProps = {
  name: string;
  image?: string | null;
  size?: "md" | "lg" | "xl";
  editable?: boolean;
  uploading?: boolean;
  onFileSelect?: (file: File) => void;
};

export function ProfileAvatar({
  name,
  image,
  size = "lg",
  editable = false,
  uploading = false,
  onFileSelect,
}: ProfileAvatarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const displayImage = preview || image;
  const sizeClass =
    size === "xl" ? "w-20 h-20 sm:w-24 sm:h-24" : size === "lg" ? "w-16 h-16 sm:w-20 sm:h-20" : "w-14 h-14";
  const iconSize = size === "xl" ? 36 : size === "lg" ? 28 : 24;

  const openPicker = () => {
    if (editable && !uploading) inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file (JPG, PNG, or WebP).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be 5MB or smaller.");
      return;
    }

    setPreview(URL.createObjectURL(file));
    onFileSelect?.(file);
    e.target.value = "";
  };

  return (
    <div className="relative flex-shrink-0">
      <button
        type="button"
        onClick={openPicker}
        disabled={!editable || uploading}
        className={cn(
          sizeClass,
          "rounded-full overflow-hidden bg-luxury-black text-white flex items-center justify-center ring-2 ring-page-dark/20",
          editable && "cursor-pointer hover:ring-gold/60 transition-all",
          !editable && "cursor-default"
        )}
        aria-label={editable ? "Upload profile photo" : name}
      >
        {displayImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={displayImage} alt={name} className="h-full w-full object-cover" />
        ) : (
          <User size={iconSize} strokeWidth={1.5} />
        )}
        {uploading && (
          <div className="absolute inset-0 bg-luxury-black/50 flex items-center justify-center">
            <div className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </button>

      {editable && (
        <>
          <button
            type="button"
            onClick={openPicker}
            disabled={uploading}
            className="absolute -bottom-0.5 -right-0.5 w-8 h-8 rounded-full bg-gold text-luxury-black flex items-center justify-center shadow-md hover:bg-gold-light transition-colors disabled:opacity-50"
            aria-label="Upload profile photo"
          >
            <Camera size={14} />
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={handleChange}
          />
        </>
      )}
    </div>
  );
}
