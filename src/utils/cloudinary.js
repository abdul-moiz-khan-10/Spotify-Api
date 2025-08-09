import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'

cloudinary.config({
    cloud_name: 'CLOUDINARY_CLOUD_NAME',
    api_key: 'CLOUDINARY_API_KEY',
    api_secret: 'CLOUDINARY_API_SECRET'
});

const uploadOnCloudinary = async (filePath) => {
    try {
        if (!filePath) return null;
        const result = await cloudinary.uploader.upload(filePath, {
            resource_type: 'auto'
        })
        fs.unlinkSync(filePath); // Remove the file after upload
        return result
    } catch (error) {
        fs.unlinkSync(filePath); // Remove the file even if upload fails
        console.error("Error uploading image to Cloudinary:", error);
        return null;
    }
}

export { uploadOnCloudinary };