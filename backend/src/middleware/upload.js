const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
  let folder = "uploads/materiales";

  if (file.fieldname === "imagen") {
    folder = "uploads/clases";
  }

  fs.mkdirSync(folder, { recursive: true });
  cb(null, folder);
},
  
  filename: (req, file, cb) => {
    const nombreUnico = Date.now() + "-" + file.originalname;
    cb(null, nombreUnico);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "archivo") {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Solo se permiten archivos PDF"), false);
    }
  } else if (file.fieldname === "imagen") {
    if (
      file.mimetype === "image/jpeg" ||
      file.mimetype === "image/png" ||
      file.mimetype === "image/webp"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Solo se permiten imágenes JPG, PNG o WEBP"), false);
    }
  }
};

const upload = multer({
  storage,
  fileFilter
});

module.exports = upload;