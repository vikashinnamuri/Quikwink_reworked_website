import { fetchData, executeData } from '../methods.js';

const ALLOWED_COLLECTIONS = ['services', 'techs', 'steps'];

export default class cmscontroller {
    async getItems(req, res, next) {
        try {
            const { collection, filter = {} } = req.body;
            if (!ALLOWED_COLLECTIONS.includes(collection)) {
                req.responseData = { status: 400, success: false, message: 'Invalid collection' };
                return next();
            }
            const result = await fetchData(collection, {}, filter);
            req.responseData = { data: result };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Error fetching collection', error: error.message };
            next();
        }
    }

    async createItem(req, res, next) {
        try {
            const { collection, ...payload } = req.body;
             if (!ALLOWED_COLLECTIONS.includes(collection)) {
                req.responseData = { status: 400, success: false, message: 'Invalid collection' };
                return next();
            }
            const result = await executeData(collection, payload, 'i');
            req.responseData = { message: 'Item created successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Creation failed', error: error.message };
            next();
        }
    }

    async updateItem(req, res, next) {
        try {
            const { collection, id, ...payload } = req.body;
            if (!ALLOWED_COLLECTIONS.includes(collection) || !id) {
                req.responseData = { status: 400, success: false, message: 'Invalid collection or missing ID' };
                return next();
            }
            const result = await executeData(collection, payload, 'u', null, { _id: id });
            req.responseData = { message: 'Item updated successfully', data: result };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Update failed', error: error.message };
            next();
        }
    }

    async deleteItem(req, res, next) {
       try {
            const { collection, id } = req.body;
             if (!ALLOWED_COLLECTIONS.includes(collection) || !id) {
                req.responseData = { status: 400, success: false, message: 'Invalid collection or missing ID' };
                return next();
            }
            
            await executeData(collection, null, 'd', null, { _id: id }, { hardDelete: true });
            req.responseData = { message: 'Item deleted safely' };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Deletion failed', error: error.message };
            next();
        }
    }
}
