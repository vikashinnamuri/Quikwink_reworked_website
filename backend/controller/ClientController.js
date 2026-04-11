import { fetchData, executeData } from '../methods.js';

export default class clientcontroller {

    async getClients(req, res, next) {
        try {
            const query = req.admin ? {} : { isVisible: true };
            const result = await fetchData('clients', {}, query);
            req.responseData = { data: result.data };
            next();
        } catch (error) {
            console.error('getClients Error:', error);
            req.responseData = { status: 500, success: false, message: 'Failed fetching clients', error: error.message };
            next();
        }
    }

    async createClient(req, res, next) {
        try {
            const { name, logoUrl, websiteUrl, isVisible = true } = req.body;
            if (!name) {
                req.responseData = { status: 400, success: false, message: 'Client name is required' };
                return next();
            }
            const clientData = { name, logoUrl: logoUrl || '', websiteUrl: websiteUrl || '', isVisible, createdAt: new Date(), updatedAt: new Date() };
            const result = await executeData('clients', clientData, 'i');
            req.responseData = { message: 'Client created successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Creation failed', error: error.message };
            next();
        }
    }

    async updateClient(req, res, next) {
        try {
            const { id, name, logoUrl, websiteUrl, isVisible } = req.body;
            if (!id) {
                req.responseData = { status: 400, success: false, message: 'Client ID missing' };
                return next();
            }
            const updates = { updatedAt: new Date() };
            if (name !== undefined) updates.name = name;
            if (logoUrl !== undefined) updates.logoUrl = logoUrl;
            if (websiteUrl !== undefined) updates.websiteUrl = websiteUrl;
            if (isVisible !== undefined) updates.isVisible = isVisible;
            const result = await executeData('clients', updates, 'u', null, { _id: id });
            req.responseData = { message: 'Client updated successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Update failed', error: error.message };
            next();
        }
    }

    async deleteClient(req, res, next) {
        try {
            const { id } = req.body;
            if (!id) {
                req.responseData = { status: 400, success: false, message: 'Client ID missing' };
                return next();
            }
            const result = await executeData('clients', null, 'd', null, { _id: id }, { hardDelete: true });
            req.responseData = { message: 'Client deleted successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Deletion failed', error: error.message };
            next();
        }
    }
}
