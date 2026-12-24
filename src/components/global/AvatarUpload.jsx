"use client";

import React, { useState, useRef } from "react";
import { Camera, Trash2, Loader2, CheckCircle2, AlertCircle, Image as ImageIcon } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

export default function AvatarUpload({ value = "", onChange, userName = "User" }) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const handleUpload = async (file) => {
    if (!file) return;

    // File validation
    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];
    if (!validTypes.includes(file.type)) {
      setError("Please select a valid image file (JPG, PNG, WEBP, GIF, SVG).");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size exceeds 5MB limit. Please upload a smaller image.");
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadSuccess(false);

    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop();
      const fileName = `avatar_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
      const filePath = `profiles/${fileName}`;

      // Upload file to Supabase storage bucket 'avatars'
      const { error: uploadErr } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true
        });

      if (uploadErr) {
        // Fallback: If bucket does not exist, convert image to data URL for seamless UX
        console.warn("Supabase storage upload fallback:", uploadErr.message);
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result;
          if (onChange) onChange(result);
          setUploadSuccess(true);
          setIsUploading(false);
        };
        reader.readAsDataURL(file);
        return;
      }

      // Retrieve public URL from Supabase Storage
      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
      if (data?.publicUrl) {
        if (onChange) onChange(data.publicUrl);
        setUploadSuccess(true);
        setTimeout(() => setUploadSuccess(false), 3000);
      }
    } catch (err) {
      setError(err?.message || "Failed to upload image. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleUpload(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    if (onChange) onChange("");
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-3 font-sans">
      <label className="block text-xs font-medium text-[var(--color-ink-2)]">
        Profile Photo &amp; Avatar
      </label>

      {/* Single Unified Card: Avatar Preview + Direct Input Controls */}
      <div className="hm-well p-4 sm:p-5 flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-5 transition-colors">
        {/* Avatar Visual Preview */}
        <div className="relative shrink-0">
          <div className="size-20 rounded-[var(--radius-card)] border border-[var(--color-rule-2)] bg-[var(--color-paper)] overflow-hidden flex items-center justify-center text-[var(--color-muted)] relative">
            {value ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={value}
                alt="Profile Avatar"
                className="size-full object-cover"
              />
            ) : (
              <span className="font-display font-bold text-2xl text-[var(--color-accent)]">
                {getInitials(userName)}
              </span>
            )}

            {isUploading && (
              <div className="absolute inset-0 bg-[var(--color-graphite)]/75 flex flex-col items-center justify-center text-[var(--color-accent-ink)] backdrop-blur-sm">
                <Loader2 className="size-6 animate-spin text-[var(--color-accent-2)]" />
              </div>
            )}
          </div>
        </div>

        {/* Action Controls & Metadata Info */}
        <div className="min-w-0 flex-1 space-y-2 text-center sm:text-left w-full">
          <div className="space-y-0.5">
            <h5 className="font-display text-sm font-semibold text-[var(--color-ink)]">
              {userName || "Your Profile"}
            </h5>
            <p className="text-xs text-[var(--color-muted)]">
              JPG, PNG, WebP up to 5MB. Photo will appear across platform headers and activity logs.
            </p>
          </div>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            onChange={handleFileSelect}
            className="hidden"
          />

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="hm-btn-primary inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium disabled:opacity-50 min-h-[40px]"
            >
              {isUploading ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Camera className="size-3.5" />
                  <span>{value ? "Change Photo" : "Upload Photo"}</span>
                </>
              )}
            </button>

            {value && !isUploading && (
              <button
                type="button"
                onClick={handleRemove}
                className="hm-btn-secondary inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--color-error)] min-h-[40px]"
              >
                <Trash2 className="size-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {uploadSuccess && (
        <div className="flex items-center gap-2 text-xs text-[var(--color-accent)] bg-[var(--color-accent-wash)] border border-[var(--color-accent-2)] p-2.5 rounded-[var(--radius-input)]">
          <CheckCircle2 className="size-4 text-[var(--color-accent)] shrink-0" />
          <span>Profile photo updated successfully!</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 p-2.5 rounded-[var(--radius-input)]">
          <AlertCircle className="size-4 text-red-500 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
