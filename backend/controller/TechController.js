import { fetchData, executeData } from '../methods.js';

export default class techcontroller {

    async getTechs(req, res, next) {
        try {
            const query = req.admin ? {} : { isVisible: true };
            const result = await fetchData('techs', {}, query);
            req.responseData = { data: result.data };
            next();
        } catch (error) {
            console.error('getTechs Error:', error);
            req.responseData = { status: 500, success: false, message: 'Failed fetching technologies', error: error.message };
            next();
        }
    }

    async createTech(req, res, next) {
        try {
            const { name, logoUrl, invertDark = false, isVisible = true } = req.body;
            if (!name) {
                req.responseData = { status: 400, success: false, message: 'Technology name is required' };
                return next();
            }
            const techData = { name, logoUrl: logoUrl || '', invertDark, isVisible, createdAt: new Date(), updatedAt: new Date() };
            const result = await executeData('techs', techData, 'i');
            req.responseData = { message: 'Technology created successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Creation failed', error: error.message };
            next();
        }
    }

    async updateTech(req, res, next) {
        try {
            const { id, name, logoUrl, invertDark, isVisible } = req.body;
            if (!id) {
                req.responseData = { status: 400, success: false, message: 'Technology ID missing' };
                return next();
            }
            const updates = { updatedAt: new Date() };
            if (name !== undefined) updates.name = name;
            if (logoUrl !== undefined) updates.logoUrl = logoUrl;
            if (invertDark !== undefined) updates.invertDark = invertDark;
            if (isVisible !== undefined) updates.isVisible = isVisible;
            const result = await executeData('techs', updates, 'u', null, { _id: id });
            req.responseData = { message: 'Technology updated successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Update failed', error: error.message };
            next();
        }
    }

    async deleteTech(req, res, next) {
        try {
            const { id } = req.body;
            if (!id) {
                req.responseData = { status: 400, success: false, message: 'Technology ID missing' };
                return next();
            }
            const result = await executeData('techs', null, 'd', null, { _id: id }, { hardDelete: true });
            req.responseData = { message: 'Technology deleted successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Deletion failed', error: error.message };
            next();
        }
    }
}
