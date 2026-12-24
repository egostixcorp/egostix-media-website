"use client";

import React, { useState, useRef } from "react";
import { useDashboard } from "@/components/Dashboard/DashboardContext";
import { uploadFileAction, getSignedUrlAction } from "@/actions/files";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter
} from "@/components/ui/sheet";
import {
  FileText,
  Download,
  Trash2,
  UploadCloud,
  FileCode,
  CheckCircle2,
  Link as LinkIcon,
  ShieldCheck,
  Loader2
} from "lucide-react";

const FilesTab = () => {
  const { activeClient, role, uploadedFiles, deleteFile, refreshSession } = useDashboard();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const clientFiles = role === "client"
    ? uploadedFiles.filter((f) => f.clientSlug === activeClient?.slug)
    : uploadedFiles.filter((f) => f.clientSlug === activeClient?.slug || activeClient?.slug === "egostix-internal");

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setError("");
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError("Please select a file to upload.");
      return;
    }

    setIsUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("client_slug", activeClient?.slug || "egostix-internal");

      const res = await uploadFileAction(formData);
      if (!res.success) {
        setError(res.error || "Failed to upload file.");
      } else {
        setSelectedFile(null);
        setIsSheetOpen(false);
        if (refreshSession) await refreshSession();
      }
    } catch (err) {
      setError(err?.message || "An unexpected error occurred during upload.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = async (file) => {
    if (!file.storagePath) {
      alert("Download link not available for this file record.");
      return;
    }
    const res = await getSignedUrlAction(file.storagePath);
    if (res.success && res.url) {
      window.open(res.url, "_blank");
    } else {
      alert(res.error || "Could not generate download URL.");
    }
  };

  const handleCopyLink = async (file) => {
    if (!file.storagePath) return;
    const res = await getSignedUrlAction(file.storagePath);
    if (res.success && res.url) {
      navigator.clipboard.writeText(res.url);
      setCopiedId(file.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Compact Actions Bar */}
      <div className="hm-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-xs font-sans text-[var(--color-ink-2)]">
          Repository files for <strong className="text-[var(--color-ink)]">{activeClient?.name || "Organization"}</strong> ({clientFiles.length})
        </span>
        <button
          type="button"
          onClick={() => setIsSheetOpen(true)}
          className="hm-btn-primary w-full sm:w-auto flex items-center justify-center gap-2 font-sans font-semibold text-xs px-4 py-2.5 min-h-[40px]"
        >
          <UploadCloud className="size-4" />
          <span>Upload new asset</span>
        </button>
      </div>

      {/* Slide-Over Sheet Drawer for File Uploads */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md bg-[var(--color-paper)] text-[var(--color-ink)] border-l border-[var(--color-rule)] p-4 sm:p-6 overflow-y-auto space-y-6">
          <SheetHeader className="text-left space-y-2 border-b border-[var(--color-rule)] pb-4">
            <SheetTitle className="text-base font-display font-bold text-[var(--color-ink)] flex items-center gap-2">
              <UploadCloud className="size-5 text-[var(--color-accent)] shrink-0" />
              <span>Upload Asset to Cloud</span>
            </SheetTitle>
            <SheetDescription className="text-xs text-[var(--color-ink-2)] font-sans">
              Upload files into the secure private storage bucket assigned to <strong className="text-[var(--color-ink)]">{activeClient?.name}</strong>.
            </SheetDescription>
          </SheetHeader>

          {error && (
            <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-400 text-xs p-3 rounded-[var(--radius-input)] font-sans">
              {error}
            </div>
          )}

          <form onSubmit={handleUploadSubmit} className="space-y-4 text-xs font-sans">
            {/* Visual Dropzone UI */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-[var(--color-rule-2)] rounded-[var(--radius-card)] p-5 sm:p-6 text-center hover:border-[var(--color-accent)] transition-colors bg-[var(--color-paper-2)] space-y-2 cursor-pointer"
            >
              <UploadCloud className="size-8 text-[var(--color-accent)] mx-auto" />
              <p className="font-mono text-xs text-[var(--color-ink)] font-semibold break-all">
                {selectedFile ? selectedFile.name : "Click to select file from device"}
              </p>
              <p className="text-[11px] text-[var(--color-muted)]">
                {selectedFile ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB` : "Supports PDF, PNG, SVG, ZIP, DOCX up to 50MB"}
              </p>
            </div>

            <SheetFooter className="pt-4 border-t border-[var(--color-rule)] flex flex-col sm:flex-row justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsSheetOpen(false)}
                className="hm-btn-secondary w-full sm:w-auto px-4 py-2.5 font-mono text-xs min-h-[44px]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isUploading || !selectedFile}
                className="hm-btn-primary w-full sm:w-auto px-5 py-2.5 disabled:opacity-50 font-mono font-semibold text-xs flex items-center justify-center gap-2 min-h-[44px]"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <span>Upload File Asset</span>
                )}
              </button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>

      {/* File List Container (Mobile Cards + Desktop Table) */}
      <div className="hm-card overflow-hidden">
        <div className="p-3.5 sm:p-4 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-display font-bold text-[var(--color-ink)] uppercase tracking-wider">
            Stored Client Files ({clientFiles.length})
          </h4>
          <span className="text-[10px] font-mono text-[var(--color-accent)] font-bold bg-[var(--color-accent-wash)] px-2.5 py-1 rounded-[var(--radius-input)] border border-[var(--color-accent-2)]/40 flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 shrink-0" />
            <span>Encrypted Cloud Bucket</span>
          </span>
        </div>

        {/* Mobile View: Responsive Card List (Visible on <sm screens) */}
        <div className="block sm:hidden divide-y divide-[var(--color-rule)]">
          {clientFiles.length === 0 ? (
            <div className="py-10 px-4 text-center text-[var(--color-muted)] font-mono text-xs">
              No files uploaded yet for this client. Tap &quot;Upload New Asset&quot; above.
            </div>
          ) : (
            clientFiles.map((file) => (
              <div key={file.id} className="p-4 space-y-3 hover:bg-[var(--color-paper-2)]/60 transition">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] text-[var(--color-accent)] border border-[var(--color-accent-2)]/40 shrink-0">
                    <FileCode className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h5 className="font-mono text-xs font-bold text-[var(--color-ink)] break-all leading-snug">
                      {file.name}
                    </h5>
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-[var(--color-muted)]">
                      <span className="px-1.5 py-0.5 bg-[var(--color-paper-2)] rounded-[var(--radius-input)] text-[var(--color-ink-2)] font-semibold">{file.type}</span>
                      <span>•</span>
                      <span>{file.size}</span>
                      <span>•</span>
                      <span>{file.uploadedAt || "Recent"}</span>
                    </div>
                  </div>
                </div>

                {/* Mobile Action Buttons Bar */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--color-rule)]">
                  <button
                    onClick={() => handleDownload(file)}
                    className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-[var(--radius-input)] bg-[var(--color-accent-wash)] text-[var(--color-accent)] font-mono text-[11px] font-semibold transition min-h-[40px]"
                    title="Download"
                  >
                    <Download className="size-3.5" />
                    <span>Download</span>
                  </button>

                  <button
                    onClick={() => handleCopyLink(file)}
                    className="hm-btn-secondary flex items-center justify-center gap-1.5 py-2 px-2 font-mono text-[11px] font-semibold min-h-[40px]"
                    title="Copy Link"
                  >
                    {copiedId === file.id ? (
                      <>
                        <CheckCircle2 className="size-3.5 text-[var(--color-accent)]" />
                        <span className="text-[var(--color-accent)]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <LinkIcon className="size-3.5" />
                        <span>Share</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => deleteFile(file.id, file.storagePath)}
                    className="hm-btn-secondary flex items-center justify-center gap-1.5 py-2 px-2 text-red-600 dark:text-red-400 font-mono text-[11px] font-semibold min-h-[40px]"
                    title="Delete"
                  >
                    <Trash2 className="size-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop View: Full Data Table (Visible on sm: and up) */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[var(--color-paper-2)] text-[10px] font-mono uppercase text-[var(--color-muted)] border-b border-[var(--color-rule)]">
              <tr>
                <th className="py-3 px-4 font-semibold">File Name</th>
                <th className="py-3 px-4 font-semibold">Document Type</th>
                <th className="py-3 px-4 font-semibold">File Size</th>
                <th className="py-3 px-4 font-semibold">Date Added</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-rule)]">
              {clientFiles.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-[var(--color-muted)] font-mono text-xs">
                    No files uploaded yet for this client context. Click &quot;Upload New Asset&quot; above.
                  </td>
                </tr>
              ) : (
                clientFiles.map((file) => (
                  <tr key={file.id} className="hover:bg-[var(--color-paper-2)]/60 transition-colors">
                    <td className="py-3.5 px-4 text-[var(--color-ink)] font-mono font-semibold flex items-center gap-2">
                      <FileCode className="size-4 text-[var(--color-accent)] shrink-0" />
                      <span>{file.name}</span>
                    </td>
                    <td className="py-3.5 px-4 text-[var(--color-ink-2)] font-mono text-[11px]">{file.type}</td>
                    <td className="py-3.5 px-4 text-[var(--color-ink-2)] font-mono text-[11px] tabular">{file.size}</td>
                    <td className="py-3.5 px-4 text-[var(--color-muted)] font-mono text-[11px]">{file.uploadedAt || "Recent"}</td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleCopyLink(file)}
                          className="text-[var(--color-muted)] hover:text-[var(--color-accent)] p-1.5 rounded-[var(--radius-input)] hover:bg-[var(--color-paper-2)] transition min-h-[36px] min-w-[36px] flex items-center justify-center"
                          title="Copy Signed Link"
                        >
                          {copiedId === file.id ? (
                            <CheckCircle2 className="size-4 text-[var(--color-accent)]" />
                          ) : (
                            <LinkIcon className="size-4" />
                          )}
                        </button>
                        <button
                          onClick={() => handleDownload(file)}
                          className="text-[var(--color-accent)] hover:opacity-80 p-1.5 rounded-[var(--radius-input)] hover:bg-[var(--color-accent-wash)] transition min-h-[36px] min-w-[36px] flex items-center justify-center"
                          title="Download Asset"
                        >
                          <Download className="size-4" />
                        </button>
                        <button
                          onClick={() => deleteFile(file.id, file.storagePath)}
                          className="text-[var(--color-muted)] hover:text-red-600 dark:hover:text-red-400 p-1.5 rounded-[var(--radius-input)] hover:bg-red-50 dark:hover:bg-red-950/40 transition min-h-[36px] min-w-[36px] flex items-center justify-center"
                          title="Delete Asset"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FilesTab;
