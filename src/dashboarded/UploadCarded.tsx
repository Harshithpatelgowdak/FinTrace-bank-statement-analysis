"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { uploadInvestigationFile } from "@/services/upload";
import { motion } from "framer-motion";
import { analyzeInvestigation } from "@/services/analyze";
import {
  UploadCloud,
  FileText,
  X,
  ArrowRight,
} from "lucide-react";

export default function UploadCarded() {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);

  const handleFile = (file: File) => {
    setSelectedFile(file);
    setUploaded(false); // Reset upload state if a new file is dropped/chosen
  };

  const onBrowse = () => {
    inputRef.current?.click();
  };

  const startUpload = async () => {
    if (!selectedFile) return;

    try {
      setUploading(true);
      setProgress(15);

      await new Promise((r) => setTimeout(r, 400));
      setProgress(40);

      const upload = await uploadInvestigationFile(selectedFile);

      // Save uploaded file path
      localStorage.setItem("uploaded_file", upload.file_path);

      setProgress(100);
      await new Promise((r) => setTimeout(r, 500));

      // Upload completed
      setUploaded(true);
    } catch (error) {
      console.error(error);
      alert("Upload Failed");
    } {
      setUploading(false);
      setProgress(0);
    }
  };

  const startAnalysis = async () => {
    try {
      setUploading(true);

      const filePath = localStorage.getItem("uploaded_file");

      if (!filePath) {
        alert("Upload a file first");
        return;
      }

      await analyzeInvestigation(filePath);

      localStorage.setItem("analysis_done", "true");

      router.push("/dashboard/overview");
    } catch (err) {
      console.error(err);
      alert("Analysis Failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-[#D4AF37]/20
        bg-[#0A0A0A]/80
        p-10
        backdrop-blur-xl
      "
    >
      {/* Gold Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10">
        <div className="text-center">
          <UploadCloud
            size={70}
            className="mx-auto text-[#D4AF37]"
          />

          <h2 className="mt-6 text-3xl font-bold">
            Upload Investigation File
          </h2>

          <p className="mt-3 text-gray-400">
            Supported formats: CSV, XLS, XLSX, PDF
          </p>
        </div>

        {/* Upload Area */}
        <div
          onClick={onBrowse}
          className="
            mt-10
            cursor-pointer
            rounded-2xl
            border-2
            border-dashed
            border-[#D4AF37]/30
            p-14
            transition-all
            duration-300
            hover:border-[#D4AF37]
            hover:bg-[#D4AF37]/5
          "
        >
          <div className="text-center">
            <UploadCloud
              className="mx-auto text-[#D4AF37]"
              size={50}
            />

            <p className="mt-5 text-lg font-semibold">
              Drag & Drop your file here
            </p>

            <p className="mt-2 text-gray-500">
              or click to browse
            </p>
          </div>

          <input
            ref={inputRef}
            hidden
            type="file"
            accept=".csv,.xls,.xlsx,.pdf"
            onChange={(e) => {
              if (e.target.files?.length) {
                handleFile(e.target.files[0]);
              }
            }}
          />
        </div>

        {/* Selected File Details */}
        {selectedFile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="
              mt-8
              flex
              items-center
              justify-between
              rounded-2xl
              border
              border-white/10
              bg-[#111]
              p-5
            "
          >
            <div className="flex items-center gap-4">
              <FileText className="text-[#D4AF37]" />

              <div>
                <p className="font-semibold text-white">
                  {selectedFile.name}
                </p>
                <p className="text-sm text-gray-500">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedFile(null);
                setUploaded(false);
              }}
              className="rounded-full p-2 text-zinc-400 transition hover:bg-red-500/20 hover:text-red-400"
            >
              <X size={18} />
            </button>
          </motion.div>
        )}

        {/* Progress Bar Rendering */}
        {uploading && !uploaded && (
          <div className="mt-8">
            <div className="mb-2 flex justify-between text-sm text-gray-400">
              <span>Uploading File</span>
              <span>{progress}%</span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-neutral-800">
              <div
                className="h-full bg-[#D4AF37] transition-all duration-500"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Action Button */}
        <motion.button
          onClick={uploaded ? startAnalysis : startUpload}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          disabled={!selectedFile || uploading}
          className="
            mt-10
            flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-2xl
            bg-[#D4AF37]
            px-6
            py-4
            font-semibold
            text-black
            transition
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          {uploading
            ? uploaded
              ? "Starting..."
              : "Uploading..."
            : uploaded
            ? "🚀 Get Started"
            : "Upload File"}

          <ArrowRight size={20} />
        </motion.button>
      </div>
    </motion.div>
  );
}