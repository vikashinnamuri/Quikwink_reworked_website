import Testimonial from '../schema/Testimonial.js';
import { executeData, fetchData } from '../methods.js';

export default class testimonialcontroller {
    async getTestimonials(req, res, next) {
        try {
            const query = req.admin ? {} : { isVisible: true };
            const result = await fetchData('testimonials', {}, query);
            req.responseData = { data: result.data };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Fetch failed', error: error.message };
            next();
        }
    }

    async createTestimonial(req, res, next) {
        try {
            const result = await executeData('testimonials', req.body, 'i');
            req.responseData = { message: 'Testimonial created successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 400, success: false, message: 'Creation failed', error: error.message };
            next();
        }
    }

    async updateTestimonial(req, res, next) {
        try {
            const { id, ...updateData } = req.body;
            const result = await executeData('testimonials', updateData, 'u', null, { _id: id });
            req.responseData = { message: 'Testimonial updated successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 400, success: false, message: 'Update failed', error: error.message };
            next();
        }
    }

    async deleteTestimonial(req, res, next) {
        try {
            const { id } = req.body;
            const result = await executeData('testimonials', null, 'd', null, { _id: id }, { hardDelete: true });
            req.responseData = { message: 'Testimonial deleted successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 400, success: false, message: 'Deletion failed', error: error.message };
            next();
        }
    }
}
