//src/features/uploads/upload-folder/useUploads.ts

import { useMutation } from "@tanstack/react-query";
import type { UploadCategory } from "../../../entities/upload/model/upload.types";

interface UploadPayload {
  file: File;
  category: UploadCategory;
  provider: "r2" | "gcs";
}

interface PresignedUrlResponse {
  uploadUrl: string;
  publicUrl: string;
  fileKey: string;
}

async function uploadToCloud({ file, category, provider }: UploadPayload) {
  const presignedRes = await fetch(
    "http://localhost:3000/api/v1/uploads/presigned-url",
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fileName: file.name,
        mimeType: file.type,
        fileSize: file.size,
        category,
        provider,
      }),
    },
  );

  if (!presignedRes.ok) {
    const err = await presignedRes.json().catch(() => {});
    throw new Error(
      `Failed to get presigned URL: ${presignedRes.status} ${presignedRes.statusText} ${err?.message || ""}`,
    );
  }

  const { uploadUrl, publicUrl, fileKey }: PresignedUrlResponse =
    await presignedRes.json();

  // after successful R2 upload, add confirm call:

  const uploadRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": file.type },
    body: file,
  });

  if (!uploadRes.ok) {
    // ← mark as failed if R2 upload fails
    await fetch("http://localhost:3000/api/v1/uploads/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // ← sends session cookie
      body: JSON.stringify({ fileKey }),
    });
    throw new Error(`Failed to directly upload file: ${uploadRes.status}`);
  }

  await fetch("http://localhost:3000/api/v1/uploads/confirm", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // ← sends session cookie
    body: JSON.stringify({ fileKey }),
  });

  return { publicUrl, fileKey };
}

export function useUploads() {
  return useMutation({ mutationFn: uploadToCloud });
}
