import { Song } from '../models/song.model.js';

export const getAllSongs = async (req, res) => {
    try {
        const songs = await Song.find().sort({ createdAt: -1 });
        res.status(200).json(songs);
    } catch (error) {
        console.log('Error fetching songs:', error);
        res.status(500).json({ message: 'Error fetching songs' });
    }
}

export const getFeaturedSongs = async (req, res) => {
    try {
        // fetch 6 random songs from the database
        // and return them as featured songs
        const songs = await Song.aggrigate([
            {
                $simple: {
                    size: 6
                }

            },
            {
                $project: {
                    _id: 1,
                    title: 1,
                    artist: 1,
                    imageUrl: 1,
                    audioUrl: 1,
                }
            }
        ]);

        return res.status(200).json(songs);
    } catch (error) {
        console.log('Error fetching featured songs:', error);
        res.status(500).json({ message: 'Error fetching featured songs' });
    }
}

export const getMadeForYouSongs = async (req, res) => {
    try {
        const songs = await Song.aggrigate([
            {
                $simple: { size: 4 }
            },
            {
                $project: {
                    _id: 1,
                    title: 1,
                    artist: 1,
                    imageUrl: 1,
                    audioUrl: 1,
                }
            }
        ])

        return res.status(200).json(songs);
    } catch (error) {
        console.log('Error fetching made for you songs:', error);
        res.status(500).json({ message: 'Error fetching made for you songs' });
    }
}

export const getTrendingSongs = async (req, res) => {
    try {
        const songs = await Song.aggrigate([
            {
                $simple: { size: 4 }
            },
            {
                $project: {
                    _id: 1,
                    title: 1,
                    artist: 1,
                    imageUrl: 1,
                    audioUrl: 1,
                }
            }
        ])

        return res.status(200).json(songs);
    } catch (error) {
        console.log('Error fetching trending songs:', error);
        res.status(500).json({ message: 'Error fetching trending songs' });
    }
}