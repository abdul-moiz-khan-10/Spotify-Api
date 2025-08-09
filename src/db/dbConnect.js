import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        const con = await mongoose.connect(process.env.MONGODB_URL)
        console.log(`Mongo DB connected !! DB Host:${con.connection.host}`);
    } catch (error) {
        console.log(`Error connecting to database: ${error.message}`);
        process.exit(1); // Exit the process with failure
    }
}

export default connectDB;