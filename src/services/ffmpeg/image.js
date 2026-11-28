import { spawn } from "child_process";
import ffmpeg from "ffmpeg-static";
import { presets } from "./presets.js";
import { ImageEncoders } from "./encoders.js";
import { ImageFormats } from "./formats.js";
import { encoderSelection } from "../../utility/encoderSelection.js";

//  function to compress media files using ffmpeg
export function ImageCompression(
  file,
  { userValues, CustomUserValues, request, format },
) {
  let ffmpegProcess;
  console.log(format);
  const normalizedFormat = String(format).trim().toLowerCase().replace(".", "");
  if (request === "custom") {
    const { Encoder, Bitrate } = CustomUserValues;
    const configurations = ImageFormats[normalizedFormat];
    console.log("configuration fetched from Formats", configurations);
    ffmpegProcess = spawn(ffmpeg, [
      "-i",
      "pipe:0",
      "-c:v",
      `${Encoder}`,
      "-crf",
      `${Bitrate}`,
      "-f",
      "image2",
      "pipe:1",
    ]);
  } else {
    const { CompressionLevel } = userValues;

    const { type, encoder } = encoderSelection(format);
    console.log("this is a encoder", encoder);

    presets.ImagePrebuildPresets[CompressionLevel].argus[3] = encoder;
    console.log(presets.ImagePrebuildPresets[CompressionLevel].argus[3]);
    ffmpegProcess = spawn(
      ffmpeg,
      presets.ImagePrebuildPresets[CompressionLevel].argus,
    );
  }

  let inputSize = 0;
  let outputSize = 0;

  // Count incoming bytes
  file.on("data", (chunk) => {
    inputSize += chunk.length;
  });

  // Count outgoing bytes
  ffmpegProcess.stdout.on("data", (chunk) => {
    outputSize += chunk.length;
  });

  file.pipe(ffmpegProcess.stdin);

  const outputstream = ffmpegProcess.stdout;

  const finished = new Promise((resolve, reject) => {
    ffmpegProcess.stderr.on("data", (data) => {
      console.log(data.toString());
    });

    ffmpegProcess.on("close", (code) => {
      if (code === 0) {
        console.log("Compression finished");

        console.log(`Original: ${(inputSize / 1024 / 1024).toFixed(2)} MB`);

        console.log(`Compressed: ${(outputSize / 1024 / 1024).toFixed(2)} MB`);

        const reduction = ((inputSize - outputSize) / inputSize) * 100;

        console.log(`Size reduced: ${reduction.toFixed(2)}%`);

        resolve({
          inputSize,
          outputSize,
          reduction,
        });
      } else {
        reject(new Error("FFmpeg failed"));
      }
    });
  });

  return {
    outputstream,
    finished,
  };
}
