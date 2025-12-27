import mongoose from 'mongoose';

mongoose.set('strictQuery', true);

const Connection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Database connected successfully (ATLAS)');
    } catch (error) {
        console.error('Database connection failed:', error.message);
        // process.exit(1);
    }
};

export default Connection;
