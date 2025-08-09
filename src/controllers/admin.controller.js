import { Song } from "../models/song.model.js";
import { Album } from "../models/album.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

export const createSong = async (req, res) => {
    try {
        if (!req.files || !req.files.audioFile || !req.files.imageFile) {
            return res.status(400).json({ message: 'please upload all files.' });
        }

        const { title, artist, albumId } = req.body;

        if (!title || !artist || !albumId) {
            return res.status(400).json({ message: 'Please provide all required fields.' });
        }

        if (title.trim() === '' || artist.trim() === '' || albumId.trim() === '') {
            return res.status(400).json({ message: 'Fields cannot be empty.' });
        }

        console.log("req.files.audeoFile", req.files.audioFile);
        console.log("req.files.imageFile", req.files.imageFile);

        var localaudioFilePath;
        if (req.files && Array.isArray(req.files.audioFile) && req.files.audioFile.length > 0) {
            localaudioFilePath = req.files.audioFile[0].path;
        }

        var localImageFilePath;
        if (req.files && Array.isArray(req.files.imageFile) && req.files.imageFile.length > 0) {
            localImageFilePath = req.files.imageFile[0].path;
        }

        const audioFile = await uploadOnCloudinary(localaudioFilePath);
        const imageFile = await uploadOnCloudinary(localImageFilePath);
        if (!audioFile || !imageFile) {
            return res.status(500).json({ message: 'Error uploading files.' });
        }

        const song = await Song.create({
            title,
            artist,
            imageUrl: imageFile.url,
            audioUrl: audioFile.url,
            duration: audioFile.duration,
            albumId: albumId || null,
        })

        // if song belongs to an album,
        if (albumId) {
            await Album.findByIdAndUpdate(albumId, {
                $push: { songs: song._id }
            });
        }

        return res.status(201)
            .json(
                {
                    message: 'Song created successfully',
                    song
                }
            );

    } catch (error) {
        console.error("Error creating song:", error.message);
        return res.status(500).json({ message: 'Internal server error', error });
    }
}

export const deleteSong = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Song ID is required.' });
        }

        const song = await Song.findById(id);
        if (!song) {
            return res.status(404).json({ message: 'Song not found.' });
        }

        if (song.albumId) {
            await Album.findByIdAndUpdate(song.albumId, {
                $pull: { songs: song._id }
            });
        }

        await Song.findByIdAndDelete(id);

        return res.status(200).json({ message: 'Song deleted successfully.' });
    } catch (error) {
        console.error("Error deleting song:", error.message);
        return res.status(500).json({ message: 'Internal server error', error });

    }
}

export const createAlbum = async (req, res) => {
    try {
        const { title, artist, releaseYear } = req.body;
        if (!title || !artist || !releaseYear) {
            return res.status(400).json({ message: 'Please provide all required fields.' });
        }

        if (title.trim() === '' || artist.trim() === '' || !releaseYear) {
            return res.status(400).json({ message: 'Fields cannot be empty.' });
        }

        if (!req.files || !req.files.imageFile) {
            return res.status(400).json({ message: 'Please upload an album cover image.' });
        }

        const localImageFilePath = req.files?.imageFile[0].path;
        const imageFile = await uploadOnCloudinary(localImageFilePath);

        if (!imageFile) {
            return res.status(500).json({ message: 'Error uploading album cover image.' });
        }

        const album = await Album.create({
            title,
            artist,
            imageUrl: imageFile.url,
            releaseYear,
        });

        return res.status(201).json({
            message: 'Album created successfully',
            album
        });

    } catch (error) {
        console.error("Error creating album:", error.message);
        return res.status(500).json({ message: 'Internal server error', error });

    }
}

export const deleteAlbum = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Album ID is required.' });
        }

        await Song.deleteMany({ albumId: id });
        const album = await Album.findByIdAndDelete(id);

        if (!album) {
            return res.status(404).json({ message: 'Album not found.' });
        }

        return res.status(200).json({ message: 'Album deleted successfully.' });
    } catch (error) {
        console.log("Error deleting album:", error.message);
        return res.status(500).json({ message: 'Internal server error', error });
    }
}

export const checkAdmin = async (req, res) => {
    try {
        // Assuming req.user is set by the protectRout middleware
        if (req.user && req.user.isAdmin) {
            return res.status(200).json({ message: 'User is an admin.' });
        } else {
            return res.status(403).json({ message: 'Access denied. User is not an admin.' });
        }
    } catch (error) {
        console.error("Error checking admin status:", error.message);
        return res.status(500).json({ message: 'Internal server error', error });
    }
}