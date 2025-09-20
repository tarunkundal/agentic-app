import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
// app.use(cors());
app.use(express.json());

// Allow CORS only from your frontend origin
app.use(
    cors({
        origin: "http://localhost:5173", // your Vite dev server
        methods: ["GET", "POST"],
    })
);

app.get("/", (req, res) => {
    res.send("RAG backend running");
});

app.post("/api/search", async (req, res) => {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: "Query is required" });

    try {
        const response = await axios.get("https://serpapi.com/search.json", {
            params: {
                engine: "google",
                q: query,
                api_key: process.env.SERPAPI_KEY,
                num: 3, // number of results
            },
        });
        console.log('response', response);

        // Extract snippets
        const snippets = response.data.organic_results?.slice(0, 3).map((r) => r.snippet) || [];
        res.json({ snippets });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch search results" });
    }
});

app.listen(process.env.PORT, () => {
    console.log(`RAG backend running on port ${process.env.PORT}`);
});
