import { useRef, useState } from "react";
import type { DragEvent } from "react";
import { useEffect } from "react";
import {
  ImagePlus,
  UploadCloud,
  X,
  RefreshCw,
} from "lucide-react";

import toast from "react-hot-toast";

interface ImageUploaderProps {
  file: File | null;
  onChange: (file: File | null) => void;
  existingImage?: string;
}

const ImageUploader = ({
  file,
  onChange,
  existingImage,
}: ImageUploaderProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState("");
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);

    // Assign the preview directly to the image
    // through the browser-generated object URL.
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      toast.error("Please select a JPEG, PNG or WebP image");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      toast.error("Image size must not exceed 5 MB");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPreview(String(reader.result));
      onChange(selectedFile);
    };

    reader.onerror = () => {
      toast.error("Unable to read the image");
    };

    reader.readAsDataURL(selectedFile);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);

    handleFile(event.dataTransfer.files[0]);
  };

  const removeImage = () => {
    setPreview("");
    onChange(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const imageSrc = file ? preview : existingImage;

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) =>
          handleFile(event.target.files?.[0])
        }
      />

      {imageSrc ? (
        <div className="relative overflow-hidden rounded-2xl bg-stone-100">

          <img
            src={imageSrc}
            alt="Clothing preview"
            className="h-96 w-full object-contain"
          />

          <div className="absolute right-3 top-3 flex gap-2">

            <button
              type="button"
              aria-label="Replace image"
              onClick={() => inputRef.current?.click()}
              className="rounded-full bg-white p-3 shadow"
            >
              <RefreshCw size={18} />
            </button>

            {file && (
              <button
                type="button"
                aria-label="Remove selected image"
                onClick={removeImage}
                className="rounded-full bg-white p-3 shadow"
              >
                <X size={18} />
              </button>
            )}

          </div>
        </div>
      ) : (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex min-h-80 flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
            dragging
              ? "border-sage bg-sage/20"
              : "border-stone-300 bg-ivory"
          }`}
        >
          <div className="mb-5 rounded-full bg-sage/20 p-5">
            <ImagePlus size={36} />
          </div>

          <h3 className="font-display text-xl font-semibold">
            Upload clothing photo
          </h3>

          <p className="mt-2 text-sm text-stone-500">
            Drag and drop your image here
          </p>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-5 flex items-center gap-2 rounded-xl bg-charcoal px-5 py-3 text-sm text-white"
          >
            <UploadCloud size={18} />
            Browse files
          </button>

          <p className="mt-4 text-xs text-stone-400">
            JPEG, PNG or WebP · Maximum 5 MB
          </p>
        </div>
      )}

      <div className="mt-4 rounded-xl bg-sage/10 p-4 text-sm text-stone-600">
        For better AI recognition and virtual try-on
        results, upload one garment at a time against
        a plain background.
      </div>
    </div>
  );
};

export default ImageUploader;