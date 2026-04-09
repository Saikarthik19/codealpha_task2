require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { OpenAI } = require('openai');

const app = express();
const PORT = process.env.PORT || 4000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

let knowledgePatterns = [];
try {
  const rawData = fs.readFileSync(path.join(__dirname, 'data', 'knowledge.json'), 'utf8');
  knowledgePatterns = JSON.parse(rawData);
} catch (error) {
  console.error('Failed to load knowledge patterns:', error.message);
}

const openai = OPENAI_API_KEY ? new OpenAI({ apiKey: OPENAI_API_KEY }) : null;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', mode: openai ? 'generative+retrieval' : 'retrieval-only' });
});

app.post('/api/chat', async (req, res) => {
  const message = (req.body?.message || '').toString().trim();
  if (!message) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  try {
    const reply = await getBotReply(message);
    res.json({ reply });
  } catch (error) {
    console.error('Chat processing error:', error);
    res.status(500).json({ error: 'Unable to generate a response right now.' });
  }
});

async function getBotReply(message) {
  const normalized = message.toLowerCase();
  const match = findBestPattern(normalized);

  if (match) {
    return match.response;
  }

  if (openai) {
    return await generateOpenAIResponse(message);
  }

  return "I'm ready to help with your questions about the chatbot, commercial use, and instant website responses. If you'd like, try asking about pricing, features, or how to integrate the assistant.";
}

function findBestPattern(text) {
  let bestMatch = null;
  let highestScore = 0;

  knowledgePatterns.forEach((pattern) => {
    const keywords = pattern.keywords || [];
    let score = 0;

    keywords.forEach((keyword) => {
      if (text.includes(keyword.toLowerCase())) {
        score += 1;
      }
    });

    if (pattern.examples) {
      pattern.examples.forEach((example) => {
        if (text.includes(example.toLowerCase())) {
          score += 2;
        }
      });
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = pattern;
    }
  });

  return highestScore > 0 ? bestMatch : null;
}

async function generateOpenAIResponse(message) {
  const prompt = `You are a helpful website chatbot assistant optimized for instant product support and sales guidance. Answer concisely and use a friendly tone. User: ${message}`;

  const completion = await openai.responses.create({
    model: 'gpt-4.1-mini',
    input: prompt,
    max_output_tokens: 250,
  });

  const rawOutput = completion.output_text || completion.output?.[0]?.content || completion.output;
  if (Array.isArray(rawOutput)) {
    return rawOutput.map((item) => {
      if (typeof item === 'string') return item;
      return item?.text || '';
    }).join('\n').trim();
  }

  return String(rawOutput || "I understand your question, but I need a little more information to answer it accurately.").trim();
}

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Chatbot server listening on http://localhost:${PORT}`);
});
