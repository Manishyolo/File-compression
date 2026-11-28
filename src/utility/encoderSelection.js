
import {
  ImageFormats,
  VideoFormats,
} from "../services/ffmpeg/formats.js";

export const encoderSelection = (format) => {
  // 1. Validate input
  if (!format) {
    throw new Error("Format not provided");
  }

  // 2. Normalize format
  const normalizedFormat = String(format)
    .trim()
    .toLowerCase()
    .replace(/^\./, "");

  // 3. Check image formats
  const imageFormat = ImageFormats[normalizedFormat];

  if (imageFormat) {
    const encoder = imageFormat.encoders[0];

    if (!encoder) {
      throw new Error(
        `No encoder available for image format "${normalizedFormat}"`
      );
    }

    return {
      format: normalizedFormat,
      type: "image",
      encoder: encoder.id,
    };
  }

  // 4. Check video formats
  const videoFormat = VideoFormats[normalizedFormat];

  if (videoFormat) {
    const encoder = videoFormat.encoders[0];

    if (!encoder) {
      throw new Error(
        `No encoder available for video format "${normalizedFormat}"`
      );
    }

    return {
      format: normalizedFormat,
      type: "video",
      encoder: encoder.id,
    };
  }

  // 5. Unsupported format
  throw new Error(
    `File format "${normalizedFormat}" is not supported`
  );
};
