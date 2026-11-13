import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/webp"];
  const allowedExtensions = /\.(jpg|jpeg|webp)$/i;

  if (
    !allowedTypes.includes(file.mimetype)
    || !allowedExtensions.test(file.originalname)
  ) {
    const error = new Error("Only JPG and WebP images are allowed.");
    error.status = 400;
    return cb(error);
  }

  return cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
    files: 1,
    fields: 0,
    parts: 1,
    fieldNameSize: 50,
  },
});

export default upload;
