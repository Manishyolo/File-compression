import { getFileType } from "../utility/fileTypes.js";
import FileUpload from "../storage/fileupload.js";
import fileModel from "../models/File.model.js";
import { ImageCompression } from "../services/ffmpeg/image.js";
import { VideoCompression } from "../services/ffmpeg/video.js";
import { ImageFormats,VideoFormats } from "../services/ffmpeg/formats.js";
import Busboy from "busboy";
import path from "path";
import fs from "fs";

// Controller to handle file compression and upload
export async function FileCompressController(req, res) {
  try {
    let userValues = {};

    const busboy = Busboy({
      headers: req.headers,
    });

    busboy.on("field", (fieldname, value) => {
      if (fieldname === "CompressionLevel") {
        userValues.CompressionLevel = value;
        console.log(fieldname, value);
      }
    });

    busboy.on("file", async function (fieldname, file, info) {
      const extension = path.extname(info.filename).toLowerCase();

      const {type,format} = getFileType(extension);

      if (type === "image") {
        console.log("image detected");
        console.log(info);
        const { outputstream, finished } = ImageCompression(file, {userValues,format});

        const uploadedfile = await FileUpload(
          outputstream,
          `compressed_${info.filename}`,
        );

        console.log(uploadedfile);

        const { url, fileType, name, thumbnailUrl } = uploadedfile;

        const newUrl = url.replace(
          "ik.imagekit.io/fmywdhh68/",
          "ik.imagekit.io/fmywdhh68/tr:orig-true/",
        );

        const fileData = await fileModel.create({
          filename: name,
          fileurl: newUrl,
          fileType: fileType,
          thumbnailurl: thumbnailUrl,
        });

        await finished;

        console.log("this finished variable", finished);

        return res
          .status(200)
          .json({ message: "file uploaded", file: fileData });
      }

      if (type === "video") {
        const { outputstream, finished } = VideoCompression(file, {userValues,format});
        console.log("this is video info", info);
        const uploadedfile = await FileUpload(
          outputstream,
          `compressed_${info.filename}`,
        );

        console.log(uploadedfile);
        const { url, fileType, name, thumbnailUrl } = uploadedfile;
       
        const newUrl = url.replace(
          "ik.imagekit.io/fmywdhh68/",
          "ik.imagekit.io/fmywdhh68/tr:orig-true/",
        );

        const fileData = await fileModel.create({
          filename: name,
          fileurl: newUrl,
          fileType: fileType,
          thumbnailurl: thumbnailUrl,
        });
        await finished;

        console.log(finished);

        return res
          .status(200)
          .json({ message: "file uploaded", file: fileData });
      }
    });

    req.pipe(busboy);
  } catch (error) {
    console.log(error);
    res.status(400).json({
      message: error,
    });
  }
}
export async function CustomFileCompressController(req, res) {
  try {
    const request = req.url.split('/')[2];
    console.log(request);

    let CustomUserValues = {};

    const busboy = Busboy({
      headers: req.headers,
    });

    busboy.on("field", (fieldname, value) => {
          if(fieldname === "Encoder" ){
              CustomUserValues.Encoder = value
          }
          if(fieldname === "Bitrate"){
            CustomUserValues.Bitrate = value
          }
           console.log(CustomUserValues);
    });

busboy.on("file", async function (fieldname, file, info) {
      const extension = path.extname(info.filename).toLowerCase();

      const {type,format} = getFileType(extension);

      if (type === "image") {
        console.log("image detected");
        console.log(info);
        const { outputstream, finished } = ImageCompression(file,{CustomUserValues,request,format});

        const uploadedfile = await FileUpload(
          outputstream,
          `compressed_${info.filename}`,
        );

        console.log(uploadedfile);

        const { url, fileType, name, thumbnailUrl } = uploadedfile;

        const newUrl = url.replace(
          "ik.imagekit.io/fmywdhh68/",
          "ik.imagekit.io/fmywdhh68/tr:orig-true/",
        );

        const fileData = await fileModel.create({
          filename: name,
          fileurl: newUrl,
          fileType: fileType,
          thumbnailurl: thumbnailUrl,
        });

        await finished;

        console.log("this finished variable", finished);

        return res
          .status(200)
          .json({ message: "file uploaded", file: fileData });
      }

      if (type === "video") {
        const { outputstream, finished } = VideoCompression(file,{CustomUserValues,request});
        console.log("this is video info", info);
        const uploadedfile = await FileUpload(
          outputstream,
          `compressed_${info.filename}`,
        );

        console.log(uploadedfile);
        const { url, fileType, name, thumbnailUrl } = uploadedfile;
       
        const newUrl = url.replace(
          "ik.imagekit.io/fmywdhh68/",
          "ik.imagekit.io/fmywdhh68/tr:orig-true/",
        );

        const fileData = await fileModel.create({
          filename: name,
          fileurl: newUrl,
          fileType: fileType,
          thumbnailurl: thumbnailUrl,
        });
        await finished;

        console.log(finished);

        return res
          .status(200)
          .json({ message: "file uploaded", file: fileData });
      }
    });

    
    req.pipe(busboy);
  } catch (error) {
    console.log(error);
    res.status(400).json({
      message: error,
    });
  }
}

export function CustomFileCompressionOptions(req,res){
         res.status(200).json({
              ImageConfig:ImageFormats,
              VideoConfig:VideoFormats
         })
}