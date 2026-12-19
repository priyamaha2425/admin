const multer = require('multer');
const path = require('path');
const fs = require('fs');

const fileFilter = (req, file, cb) => {

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPG, JPEG, PNG and WEBP images are allowed'));
    }

};

const handleUpload = (folder) => {

    const storage = multer.diskStorage({

        destination: (req, file, cb) => {

            const uploadPath = path.join(
                __dirname,
                '../public/uploads',
                folder
            );

            fs.mkdirSync(uploadPath, { recursive: true });

            cb(null, uploadPath);
        },

        filename: (req, file, cb) => {

            const uniqueName = Date.now() + '-' +
                Math.round(Math.random() * 1E9);

            cb(
                null,
                uniqueName + path.extname(file.originalname).toLowerCase()
            );
        }

    });

    const upload = multer({
        storage,
        fileFilter,
        limits: {
            fileSize: 2 * 1024 * 1024
        }
    });

    return (req, res, next) => {

        upload.single('image')(req, res, (err) => {

            if (err instanceof multer.MulterError) {

                let message = err.message;

                if (err.code === 'LIMIT_FILE_SIZE') {
                    message = 'Image size should not exceed 2MB';
                }

                return res.status(400).json({
                    success: false,
                    message
                });
            }

            if (err) {
                return res.status(400).json({
                    success: false,
                    message: err.message
                });
            }

            next();
        });

    };

};

module.exports = handleUpload;