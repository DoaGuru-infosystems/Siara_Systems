import multer from "multer";

const uploadBlogImage = multer({
    storage: multer.memoryStorage(),

    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            "image/svg+xml",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.mimetype)) {
            return cb(
                new Error("Only SVG and WebP images are allowed.")
            );
        }

        cb(null, true);
    },

    limits: {
        fileSize: 500 * 1024
    }
});

export default uploadBlogImage;
