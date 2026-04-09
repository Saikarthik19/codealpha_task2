# CodeAlpha AI Chatbot

A website-integrated AI chatbot scaffold with retrieval-based patterns, instant responses, and optional generative fallback.

## What is included

- `server.js`: Express backend with pattern matching and OpenAI generative fallback.
- `public/index.html`: Responsive chat interface integrated directly into a landing page.
- `public/chatbot.js`: Frontend logic for instant interactions and smooth messaging.
- `data/knowledge.json`: Predefined commercial question patterns and responses.

## Features

- Retrieval-based answer matching for core business queries.
- Optional OpenAI generative fallback when the pattern library does not match.
- Website-ready chat UI designed for user engagement.
- Simple integration path for commercial websites.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your OpenAI API key (optional):
   ```env
   OPENAI_API_KEY=your_api_key_here
   ```

3. Run the app:
   ```bash
   npm start
   ```

4. Open `http://localhost:4000` in your browser.

## Extend the chatbot

- Add more `keywords` and `examples` to `data/knowledge.json`.
- Customize responses for product-specific or commercial use cases.
- Enable generative responses by providing a valid `OPENAI_API_KEY`.

## Notes

- The chatbot is ready for prototype use on a website.
- It supports instant responses and can be expanded into a full commercial assistant with more training patterns.
