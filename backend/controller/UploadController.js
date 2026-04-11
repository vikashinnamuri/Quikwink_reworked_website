import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';

// Configure Cloudinary from env vars
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key:    process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Dynamic storage — folder is passed per request via req.body.folder or defaults to 'quikwink'
const storage = new CloudinaryStorage({
    cloudinary,
    params: async (req, file) => ({
        folder: req.body.folder || req.query.folder || 'quikwink/general',
        allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'],
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        public_id: `${Date.now()}-${file.originalname.replace(/\.[^.]+$/, '').replace(/\s+/g, '_')}`,
    }),
});

export const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
});

// POST /api/upload
// multipart/form-data: { file, folder? }
export async function uploadImage(req, res, next) {
    try {
        if (!req.file) {
            req.responseData = { status: 400, success: false, message: 'No file received' };
            return next();
        }
        req.responseData = {
            success: true,
            data: {
                url:       req.file.path,
                publicId:  req.file.filename,
                format:    req.file.mimetype,
                size:      req.file.size,
            },
        };
        next();
    } catch (error) {
        console.error('Upload error:', error);
        req.responseData = { status: 500, success: false, message: 'Upload failed', error: error.message };
        next();
    }
}

// POST /api/upload/delete
// body: { publicId }
export async function deleteImage(req, res, next) {
    try {
        const { publicId } = req.body;
        if (!publicId) {
            req.responseData = { status: 400, success: false, message: 'publicId is required' };
            return next();
        }
        await cloudinary.uploader.destroy(publicId);
        req.responseData = { success: true, message: 'Image deleted from Cloudinary' };
        next();
    } catch (error) {
        console.error('Delete image error:', error);
        req.responseData = { status: 500, success: false, message: 'Delete failed', error: error.message };
        next();
    }
}

/**
 * Automates native backend Cloudinary garbage collection bypassing the client.
 * Parses versioning and domains cleanly.
 */
export async function deleteImageByUrl(url) {
    if (!url || typeof url !== 'string' || !url.includes('cloudinary.com')) return;
    try {
        const splitUrl = url.split('/upload/');
        if (splitUrl.length > 1) {
            let path = splitUrl[1];
            // Drop dynamic versioning array cache prefix reliably
            if (path.match(/^v\d+\//)) {
                path = path.substring(path.indexOf('/') + 1);
            }
            // Strip file extensions to harvest pure public_id safely
            const extIndex = path.lastIndexOf('.');
            const publicId = extIndex !== -1 ? path.substring(0, extIndex) : path;
            
            if (publicId) {
                await cloudinary.uploader.destroy(publicId);
            }
        }
    } catch (err) {
        console.error('Core GC Error [Cloudinary]:', err);
    }
}
