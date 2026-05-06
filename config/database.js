import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);     // Exit process with failure
    }
};

/**
 * disconnectDB () => {}
 * 
 */

// commonjs => module.exports = connectDB; 

// export { connectDB, disconnectDB };

export default connectDB;
