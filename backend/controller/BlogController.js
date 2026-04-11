import Blog from '../schema/Blog.js';
import { executeData, fetchData } from '../methods.js';
import { deleteImageByUrl } from './UploadController.js';

export default class blogcontroller {
    async getBlogs(req, res, next) {
        try {
            const query = req.admin ? {} : { isPublished: true };
            const result = await fetchData('blogs', {}, query);
            req.responseData = { data: result.data };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Fetch failed', error: error.message };
            next();
        }
    }

    async getBlogBySlug(req, res, next) {
        try {
            const { slug } = req.body;
            const result = await fetchData('blogs', {}, { slug });
            if (!result.data || result.data.length === 0) {
                req.responseData = { status: 404, success: false, message: 'Blog not found' };
            } else {
                req.responseData = { data: result.data[0] };
            }
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Fetch failed', error: error.message };
            next();
        }
    }

    async createBlog(req, res, next) {
        try {
            const result = await executeData('blogs', req.body, 'i');
            req.responseData = { message: 'Blog created successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 400, success: false, message: 'Creation failed', error: error.message };
            next();
        }
    }

    async updateBlog(req, res, next) {
        try {
            const { id, ...updateData } = req.body;

            // Orphan Collection: Verify divergence before destroying via UploadController natively
            if (updateData.coverImage) {
                 const oldBlogData = await fetchData('blogs', {}, { _id: id });
                 if (oldBlogData && oldBlogData.data && oldBlogData.data.length > 0) {
                     const oldCover = oldBlogData.data[0].coverImage;
                     if (oldCover && oldCover !== updateData.coverImage) {
                         await deleteImageByUrl(oldCover);
                     }
                 }
            }

            const result = await executeData('blogs', updateData, 'u', null, { _id: id });
            req.responseData = { message: 'Blog updated successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 400, success: false, message: 'Update failed', error: error.message };
            next();
        }
    }

    async deleteBlog(req, res, next) {
        try {
            const { id } = req.body;

            // Orphan Collection: Shred legacy Cloudinary files prior to DB clearance mapping
            const existingLayer = await fetchData('blogs', {}, { _id: id });
            if (existingLayer && existingLayer.data && existingLayer.data.length > 0) {
                 const targetImage = existingLayer.data[0].coverImage;
                 if (targetImage) await deleteImageByUrl(targetImage);
            }

            const result = await executeData('blogs', null, 'd', null, { _id: id }, { hardDelete: true });
            req.responseData = { message: 'Blog deleted successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 400, success: false, message: 'Deletion failed', error: error.message };
            next();
        }
    }
}
