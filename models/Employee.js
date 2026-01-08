import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    position: {
        type: String,
        required: true
    },
    level: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    dateHired: {
        type: Date,
        default: Date.now
    },
    currentlyEmployed: {
        type: Boolean,
        default: true
    }
});

export default mongoose.model('Employee', employeeSchema);