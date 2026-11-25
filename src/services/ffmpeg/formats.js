
// Shared audio encoder configurations
const Audio = {
  aac: { id: "aac", label: "AAC", codec: "aac" },
  mp3: { id: "libmp3lame", label: "MP3", codec: "libmp3lame" },
  opus: { id: "libopus", label: "Opus", codec: "libopus" },
  vorbis: { id: "libvorbis", label: "Vorbis", codec: "libvorbis" },
  flac: { id: "flac", label: "FLAC", codec: "flac" },
  pcm: { id: "pcm_s16le", label: "PCM", codec: "pcm_s16le" },
};

// Image formats
export const ImageFormats = {
  jpeg: {
    label: "JPEG",
    extension: ".jpg",
    mimeType: "image/jpeg",
    muxer: "image2pipe",
    defaultEncoder: "mjpeg",

    encoders: [
      {
        id: "mjpeg",
        label: "Motion JPEG",
        codec: "mjpeg",
        quality: {
          type: "qscale",
          option: "-q:v",
          default: 3,
          min: 2,
          max: 31,
        },
        supportsPreset: false,
      },
    ],
  },

  png: {
    label: "PNG",
    extension: ".png",
    mimeType: "image/png",
    muxer: "image2pipe",
    defaultEncoder: "png",

    encoders: [
      {
        id: "png",
        label: "PNG",
        codec: "png",
        quality: {
          type: "compression",
          option: "-compression_level",
          default: 6,
          min: 0,
          max: 9,
        },
        supportsPreset: false,
      },
    ],
  },

  webp: {
    label: "WebP",
    extension: ".webp",
    mimeType: "image/webp",
    muxer: "webp",
    defaultEncoder: "libwebp",

    encoders: [
      {
        id: "libwebp",
        label: "WebP",
        codec: "libwebp",
        quality: {
          type: "quality",
          option: "-quality",
          default: 75,
          min: 0,
          max: 100,
        },
        supportsPreset: false,
      },
    ],
  },

  bmp: {
    label: "Bitmap",
    extension: ".bmp",
    mimeType: "image/bmp",
    muxer: "image2pipe",
    defaultEncoder: "bmp",

    encoders: [
      {
        id: "bmp",
        label: "BMP",
        codec: "bmp",
        quality: null,
        supportsPreset: false,
      },
    ],
  },

  tiff: {
    label: "TIFF",
    extension: ".tiff",
    mimeType: "image/tiff",
    muxer: "image2pipe",
    defaultEncoder: "tiff",

    encoders: [
      {
        id: "tiff",
        label: "TIFF",
        codec: "tiff",
        quality: null,
        supportsPreset: false,
      },
    ],
  },
};

// Video formats
export const VideoFormats = {
  mp4: {
    label: "MP4",
    extension: ".mp4",
    mimeType: "video/mp4",
    muxer: "mp4",

    outputOptions: [
      "-movflags",
      "frag_keyframe+empty_moov",
    ],

    defaultEncoder: "libx264",

    encoders: [
      {
        id: "libx264",
        label: "H.264",
        codec: "libx264",
        quality: {
          type: "crf",
          option: "-crf",
          default: 23,
          min: 0,
          max: 51,
        },
        supportsPreset: true,
        defaultPreset: "medium",
        audioEncoders: [Audio.aac],
        defaultAudioEncoder: "aac",
      },

      {
        id: "libx265",
        label: "H.265",
        codec: "libx265",
        quality: {
          type: "crf",
          option: "-crf",
          default: 28,
          min: 0,
          max: 51,
        },
        supportsPreset: true,
        defaultPreset: "medium",
        audioEncoders: [Audio.aac],
        defaultAudioEncoder: "aac",
      },

      {
        id: "mpeg4",
        label: "MPEG-4 Part 2",
        codec: "mpeg4",
        quality: {
          type: "qscale",
          option: "-q:v",
          default: 5,
          min: 1,
          max: 31,
        },
        supportsPreset: false,
        audioEncoders: [Audio.aac],
        defaultAudioEncoder: "aac",
      },

      {
        id: "libaom-av1",
        label: "AV1",
        codec: "libaom-av1",
        quality: {
          type: "crf",
          option: "-crf",
          default: 30,
          min: 0,
          max: 63,
        },
        outputOptions: ["-b:v", "0"],
        supportsPreset: false,
        audioEncoders: [Audio.aac],
        defaultAudioEncoder: "aac",
      },
    ],
  },

  mkv: {
    label: "Matroska (MKV)",
    extension: ".mkv",
    mimeType: "video/x-matroska",
    muxer: "matroska",
    defaultEncoder: "libx264",

    encoders: [
      {
        id: "libx264",
        label: "H.264",
        codec: "libx264",
        quality: {
          type: "crf",
          option: "-crf",
          default: 23,
          min: 0,
          max: 51,
        },
        supportsPreset: true,
        defaultPreset: "medium",
        audioEncoders: [
          Audio.aac,
          Audio.opus,
          Audio.flac,
          Audio.mp3,
        ],
        defaultAudioEncoder: "aac",
      },

      {
        id: "libx265",
        label: "H.265",
        codec: "libx265",
        quality: {
          type: "crf",
          option: "-crf",
          default: 28,
          min: 0,
          max: 51,
        },
        supportsPreset: true,
        defaultPreset: "medium",
        audioEncoders: [
          Audio.aac,
          Audio.opus,
          Audio.flac,
          Audio.mp3,
        ],
        defaultAudioEncoder: "aac",
      },

      {
        id: "libvpx-vp9",
        label: "VP9",
        codec: "libvpx-vp9",
        quality: {
          type: "crf",
          option: "-crf",
          default: 32,
          min: 0,
          max: 63,
        },
        outputOptions: ["-b:v", "0"],
        supportsPreset: false,
        audioEncoders: [Audio.opus, Audio.vorbis],
        defaultAudioEncoder: "libopus",
      },

      {
        id: "libaom-av1",
        label: "AV1",
        codec: "libaom-av1",
        quality: {
          type: "crf",
          option: "-crf",
          default: 30,
          min: 0,
          max: 63,
        },
        outputOptions: ["-b:v", "0"],
        supportsPreset: false,
        audioEncoders: [Audio.opus],
        defaultAudioEncoder: "libopus",
      },
    ],
  },

  webm: {
    label: "WebM",
    extension: ".webm",
    mimeType: "video/webm",
    muxer: "webm",
    defaultEncoder: "libvpx-vp9",

    encoders: [
      {
        id: "libvpx",
        label: "VP8",
        codec: "libvpx",
        quality: {
          type: "crf",
          option: "-crf",
          default: 30,
          min: 0,
          max: 63,
        },
        outputOptions: ["-b:v", "0"],
        supportsPreset: false,
        audioEncoders: [Audio.opus, Audio.vorbis],
        defaultAudioEncoder: "libopus",
      },

      {
        id: "libvpx-vp9",
        label: "VP9",
        codec: "libvpx-vp9",
        quality: {
          type: "crf",
          option: "-crf",
          default: 32,
          min: 0,
          max: 63,
        },
        outputOptions: ["-b:v", "0"],
        supportsPreset: false,
        audioEncoders: [Audio.opus, Audio.vorbis],
        defaultAudioEncoder: "libopus",
      },

      {
        id: "libaom-av1",
        label: "AV1",
        codec: "libaom-av1",
        quality: {
          type: "crf",
          option: "-crf",
          default: 30,
          min: 0,
          max: 63,
        },
        outputOptions: ["-b:v", "0"],
        supportsPreset: false,
        audioEncoders: [Audio.opus],
        defaultAudioEncoder: "libopus",
      },
    ],
  },

  mov: {
    label: "QuickTime MOV",
    extension: ".mov",
    mimeType: "video/quicktime",
    muxer: "mov",
    outputOptions: [
      "-movflags",
      "frag_keyframe+empty_moov",
    ],
    defaultEncoder: "libx264",

    encoders: [
      {
        id: "libx264",
        label: "H.264",
        codec: "libx264",
        quality: {
          type: "crf",
          option: "-crf",
          default: 23,
          min: 0,
          max: 51,
        },
        supportsPreset: true,
        defaultPreset: "medium",
        audioEncoders: [Audio.aac, Audio.pcm],
        defaultAudioEncoder: "aac",
      },

      {
        id: "libx265",
        label: "H.265",
        codec: "libx265",
        quality: {
          type: "crf",
          option: "-crf",
          default: 28,
          min: 0,
          max: 51,
        },
        supportsPreset: true,
        defaultPreset: "medium",
        audioEncoders: [Audio.aac, Audio.pcm],
        defaultAudioEncoder: "aac",
      },

      {
        id: "mpeg4",
        label: "MPEG-4 Part 2",
        codec: "mpeg4",
        quality: {
          type: "qscale",
          option: "-q:v",
          default: 5,
          min: 1,
          max: 31,
        },
        supportsPreset: false,
        audioEncoders: [Audio.aac, Audio.pcm],
        defaultAudioEncoder: "aac",
      },
    ],
  },

  avi: {
    label: "Audio Video Interleave",
    extension: ".avi",
    mimeType: "video/x-msvideo",
    muxer: "avi",
    defaultEncoder: "mpeg4",

    encoders: [
      {
        id: "mpeg4",
        label: "MPEG-4 Part 2",
        codec: "mpeg4",
        quality: {
          type: "qscale",
          option: "-q:v",
          default: 5,
          min: 1,
          max: 31,
        },
        supportsPreset: false,
        audioEncoders: [Audio.mp3, Audio.pcm],
        defaultAudioEncoder: "libmp3lame",
      },

      {
        id: "mjpeg",
        label: "Motion JPEG",
        codec: "mjpeg",
        quality: {
          type: "qscale",
          option: "-q:v",
          default: 3,
          min: 2,
          max: 31,
        },
        supportsPreset: false,
        audioEncoders: [Audio.mp3, Audio.pcm],
        defaultAudioEncoder: "libmp3lame",
      },

      {
        id: "libx264",
        label: "H.264",
        codec: "libx264",
        quality: {
          type: "crf",
          option: "-crf",
          default: 23,
          min: 0,
          max: 51,
        },
        supportsPreset: true,
        defaultPreset: "medium",
        audioEncoders: [Audio.mp3, Audio.pcm],
        defaultAudioEncoder: "libmp3lame",
      },
    ],
  },
};
