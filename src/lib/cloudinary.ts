// Uploads a file directly from the browser to Cloudinary using an unsigned
// upload preset — no backend or secret key required.
//
// Setup required (see CLOUDINARY_SETUP.md for full steps):
// 1. Create a free Cloudinary account at https://cloudinary.com
// 2. Create an unsigned upload preset in Settings > Upload
// 3. Add your cloud name and preset name to .env.local

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "YOUR_CLOUD_NAME";
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "YOUR_UPLOAD_PRESET";

export interface CloudinaryUploadResult {
  url: string;
  fileName: string;
  bytes: number;
  format: string;
}

export async function uploadToCloudinary(file: File): Promise<CloudinaryUploadResult> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);
  // "raw" resource type handles PDFs, DOCX, and any non-image/video file
  formData.append("resource_type", "raw");

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/raw/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.error?.message || "File upload failed. Please try again."
    );
  }

  const data = await response.json();

  return {
    url: data.secure_url,
    fileName: file.name,
    bytes: data.bytes,
    format: data.format || file.name.split(".").pop() || "",
  };
}

// Validates file before upload — call this before uploadToCloudinary
export function validateManuscriptFile(file: File): string | null {
  const MAX_SIZE_MB = 10;
  const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

  const extension = "." + (file.name.split(".").pop()?.toLowerCase() || "");
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return "Please upload a PDF, DOC, or DOCX file.";
  }

  const sizeMB = file.size / (1024 * 1024);
  if (sizeMB > MAX_SIZE_MB) {
    return `File is too large. Please upload a file under ${MAX_SIZE_MB}MB.`;
  }

  return null;
}
/** Uploads an image (cover, logo, photo) and returns its secure URL. Requires the unsigned preset to allow images. */
export async function uploadImageToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, { method: "POST", body: formData });
  if (!response.ok) throw new Error("The image couldn’t be uploaded.");
  const data = await response.json() as { secure_url?: string };
  if (!data.secure_url) throw new Error("The image couldn’t be uploaded.");
  return data.secure_url;
}

export const imageUploadsEnabled = Boolean(process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME && process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
