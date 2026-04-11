import { fetchData, executeData } from '../methods.js';

export default class partnercontroller {
    
    // FETCH ALL PARTNERS
    async getPartners(req, res, next) {
        try {
            const result = await fetchData('partners', {}, {});
            req.responseData = { data: result.data };
            next();
        } catch (error) {
            console.error('getPartners Error:', error);
            req.responseData = { status: 500, success: false, message: 'Failed fetching partners', error: error.message };
            next();
        }
    }

    // CREATE PARTNER
    async createPartner(req, res, next) {
        try {
            const { name, logoUrl, websiteUrl, isVisible = true } = req.body;
            
            if (!name) {
                req.responseData = { status: 400, success: false, message: 'Partner name is required' };
                return next();
            }

            const partnerData = {
                name,
                logoUrl: logoUrl || '',
                websiteUrl: websiteUrl || '',
                isVisible,
                createdAt: new Date(),
                updatedAt: new Date()
            };

            const result = await executeData('partners', partnerData, 'i');
            req.responseData = { message: 'Partner created successfully', data: result };
            next();
        } catch (error) {
             console.error('createPartner Error:', error);
             req.responseData = { status: 500, success: false, message: 'Creation failed', error: error.message };
             next();
        }
    }

    // UPDATE PARTNER
    async updatePartner(req, res, next) {
        try {
            const { id, name, logoUrl, websiteUrl, isVisible } = req.body;

            if (!id) {
                req.responseData = { status: 400, success: false, message: 'Partner ID missing from payload body' };
                return next();
            }

            const updates = { updatedAt: new Date() };
            if (name !== undefined) updates.name = name;
            if (logoUrl !== undefined) updates.logoUrl = logoUrl;
            if (websiteUrl !== undefined) updates.websiteUrl = websiteUrl;
            if (isVisible !== undefined) updates.isVisible = isVisible;

            const result = await executeData('partners', updates, 'u', null, { _id: id });
            req.responseData = { message: 'Partner updated successfully', data: result };
            next();
        } catch (error) {
             console.error('updatePartner Error:', error);
             req.responseData = { status: 500, success: false, message: 'Update failed', error: error.message };
             next();
        }
    }

    // DELETE PARTNER
    async deletePartner(req, res, next) {
        try {
            const { id } = req.body;
            if (!id) {
                req.responseData = { status: 400, success: false, message: 'Partner ID missing from payload body' };
                return next();
            }
            
            const result = await executeData('partners', null, 'd', null, { _id: id }, { hardDelete: true });
            req.responseData = { message: 'Partner deleted successfully', data: result };
            next();
        } catch (error) {
             console.error('deletePartner Error:', error);
             req.responseData = { status: 500, success: false, message: 'Deletion failed', error: error.message };
             next();
        }
    }
}
