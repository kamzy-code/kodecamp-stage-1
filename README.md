# KodeCamp Stage 1

## Project Description

This is a simple command-line interface (CLI) application built with TypeScript and Node.js. It allows users to input a prompt and receive an AI-generated response using the OpenRouter API.

The application:
- Accepts a user prompt as input
- Sends the prompt to an AI text generation API via OpenRouter
- Extracts and displays the response from the LLM

## Setup

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/kamzy-codee/kodecamp-stage-1.git
   cd kodecamp-stage-1
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your environment variables (see below).

4. Build the project:
   ```bash
   npm run build
   ```

### Environment Variables

Create a `.env` file in the root of the project with the following variables:

- `OPENROUTER_API_KEY`: Your OpenRouter API key. Get one by creating an account at [OpenRouter.ai](https://openrouter.ai/)
- `MODEL_NAME`: The name of the AI model to use (e.g., "openai/gpt-3.5-turbo")

Example `.env` file:
```
OPENROUTER_API_KEY=your_api_key_here
MODEL_NAME=openai/gpt-3.5-turbo
```

### Usage

Run the application:
```bash
npm start
```

Or for development:
```bash
npm run dev
```

The CLI will prompt you for your name and then for a message. It will then generate a response using the OpenRouter API and display it in the terminal.

To pass a prompt directly (if modified for command-line args):
```bash
node dist/main.js "Your prompt here"
```

## Technologies Used
- TypeScript
- Node.js
- OpenRouter API
- readline (for CLI input)