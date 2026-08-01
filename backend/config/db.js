import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/codemanthan');
    console.log(`✅ [CodeManthan DB] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ [CodeManthan DB] Error: ${error.message}`);
    // Do not exit process in dev if DB is offline, let it log warning so server can still serve mock/fallback if needed or retry
    console.warn('⚠️ Please ensure MongoDB is running locally on port 27017 or check your MONGODB_URI.');
  }
};

export default connectDB;
