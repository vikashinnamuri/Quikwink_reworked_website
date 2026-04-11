import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema({
    clientName: {
        type: String,
        required: true
    },
    company: {
        type: String,
        default: ''
    },
    message: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        default: 5,
        min: 1,
        max: 5
    },
    photo: {
        type: String,
        default: ''
    },
    isVisible: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

export default mongoose.model('Testimonial', TestimonialSchema);
