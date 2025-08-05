import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs/promises';
import path from 'path';
import { pipeline } from '@xenova/transformers';
import cosineSimilarity from 'cosine-similarity';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

let embedder;
let corpusEmbeddings = []; // [{ doc, vector }]

// Load model and preprocess corpus
const init = async () => {
  console.log('Loading model.');
  embedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');

  console.log('Loading corpus.');
  const files = await fs.readdir('./corpus');
  for (const file of files) {
    const text = await fs.readFile(`./corpus/${file}`, 'utf-8');
    const output = await embedder(text, { pooling: 'mean', normalize: true });
    corpusEmbeddings.push({ doc: file, vector: output.data });
  }

  console.log('Model and corpus ready!');
};

// API route
app.post('/api/check', async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text is required' });

  const queryVec = (await embedder(text, { pooling: 'mean', normalize: true })).data;

  let bestMatch = { doc: null, similarity: 0 };

  for (const item of corpusEmbeddings) {
    const sim = cosineSimilarity(queryVec, item.vector);
    if (sim > bestMatch.similarity) {
      bestMatch = { doc: item.doc, similarity: sim };
    }
  }

  const result = {
    similarity: bestMatch.similarity,
    matched_doc: bestMatch.doc,
    plagiarized: bestMatch.similarity >= 0.8,
  };

  res.json(result);
});

app.listen(PORT, async () => {
  await init();
  console.log(`Server running at http://localhost:${PORT}`);
});
