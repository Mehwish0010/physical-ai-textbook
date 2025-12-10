# Context7 MCP Server Setup Guide

This document explains how to configure and use the Context7 MCP server with Claude Code for semantic search and context management.

## What is Context7?

Context7 is an Upstash-powered MCP (Model Context Protocol) server that provides:
- Semantic search across your documentation
- Vector-based similarity search
- Context embedding and retrieval
- Knowledge base management

## Setup Instructions

### 1. Get Upstash Credentials

1. Visit [Upstash Console](https://console.upstash.com/vector)
2. Create a new Vector Database (or use an existing one)
3. Copy your credentials:
   - `UPSTASH_VECTOR_REST_URL`
   - `UPSTASH_VECTOR_REST_TOKEN`

### 2. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your actual credentials:
   ```env
   UPSTASH_VECTOR_REST_URL=https://your-actual-url.upstash.io
   UPSTASH_VECTOR_REST_TOKEN=your_actual_token_here
   ```

3. **IMPORTANT**: Never commit `.env` to git (already in `.gitignore`)

### 3. MCP Configuration

The MCP server is already configured in `.claude/mcp.json`:

```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["@upstash/context7-mcp"],
      "env": {
        "UPSTASH_VECTOR_REST_URL": "${env:UPSTASH_VECTOR_REST_URL}",
        "UPSTASH_VECTOR_REST_TOKEN": "${env:UPSTASH_VECTOR_REST_TOKEN}"
      }
    }
  }
}
```

### 4. Restart Claude Code

After setting up environment variables, restart Claude Code to load the MCP server.

## Usage

Once configured, the Context7 MCP server provides tools for:

- **Indexing documentation**: Add Markdown files to the vector database
- **Semantic search**: Query documentation using natural language
- **Context retrieval**: Get relevant context for AI responses
- **Embedding management**: Store and retrieve text embeddings

## Integration with Docusaurus Platform

This MCP server will be useful for:

1. **Future RAG Chatbot** (per constitution's AI-Native principle):
   - Index all documentation pages from Docusaurus
   - Enable semantic Q&A for hackathon participants
   - Provide context-aware responses about Physical AI topics

2. **Documentation Search Enhancement**:
   - Improve search beyond keyword matching
   - Find related topics across sections
   - Suggest relevant pages based on user queries

## Troubleshooting

**MCP server not loading?**
- Check that `.env` file exists and has correct credentials
- Verify environment variables are set: `echo $UPSTASH_VECTOR_REST_URL`
- Restart Claude Code completely

**Connection errors?**
- Verify Upstash Vector Database is active in console
- Check that REST URL and token are correct
- Ensure no firewall blocking Upstash endpoints

**Command not found?**
- The server runs via `npx` (no global install needed)
- Ensure Node.js and npm are installed: `node --version`

## Next Steps

After MCP server is working:

1. Test basic embedding/search functionality
2. Plan integration with Docusaurus content
3. Design RAG pipeline for AI tutor feature (future spec)
4. Consider batch indexing strategy for documentation pages

## References

- [Context7 Documentation](https://context7.com)
- [Upstash Vector Database](https://upstash.com/docs/vector)
- [MCP Protocol](https://modelcontextprotocol.io)
- [Claude Code MCP Guide](https://github.com/anthropics/claude-code)
