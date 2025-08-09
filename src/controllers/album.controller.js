import { Album } from '../models/album.model.js'


export const getAllAlbums = async (req, res) => {
    try {
        const albums = await Album.find()
        res.status(200).json({ message: "album find successfully." }, albums)
    } catch (error) {
        console.log("Error fatching album:", error.message);
        return res.status(500).json({ message: 'Internal server error', error });
    }
}

export const getAlbumById = async (req, res) => {
    try {
        const { albumId } = req.params;

        const album = await Album.findById(albumId).populate("songs")

        if (!album) {
            return res.status(404).json({ message: "album not found." })
        }

        res.status(200).json(album)
    } catch (error) {
        console.log("Error fetching albumById:", error.message);
        return res.status(500).json({ message: 'Internal server error', error });
    }
}