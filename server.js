import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static('public'));

// Semua endpoint API sama seperti sebelumnya
app.get('/api/manga/popular', async (req, res) => {
    try {
        const response = await fetch('https://api.mangadex.org/manga?limit=24&order[followedCount]=desc&includes[]=cover_art&contentRating[]=safe');
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/manga/latest', async (req, res) => {
    try {
        const response = await fetch('https://api.mangadex.org/manga?limit=24&order[latestUploadedChapter]=desc&includes[]=cover_art&contentRating[]=safe');
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/manga/search', async (req, res) => {
    try {
        const query = req.query.q;
        const response = await fetch(`https://api.mangadex.org/manga?limit=24&title=${encodeURIComponent(query)}&includes[]=cover_art&contentRating[]=safe`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/manga/:id/chapters', async (req, res) => {
    try {
        const mangaId = req.params.id;
        const response = await fetch(`https://api.mangadex.org/manga/${mangaId}/feed?limit=50&order[chapter]=desc&translatedLanguage[]=en`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/chapter/:id', async (req, res) => {
    try {
        const chapterId = req.params.id;
        const response = await fetch(`https://api.mangadex.org/at-home/server/${chapterId}`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 MyMangazen running on port ${PORT}`);
});