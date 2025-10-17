/**
 * MCP Server Configuration
 * Application-specific settings for the MCP API server
 */

export interface McpServerConfig {
  baseUrl: string;
  apiUrl: string;
  timeout: number;
  retries: number;
  services: {
    ollamaUrl: string;
    chromaUrl: string;
  };
  features: {
    semanticSearch: boolean;
    aiGeneration: boolean;
    documentProcessing: boolean;
  };
}

export const mcpServerConfig: McpServerConfig = {
  baseUrl: process.env.MCP_BASE_URL || 'http://localhost:3010',
  apiUrl: process.env.MCP_API_URL || 'http://localhost:3010/api',
  timeout: 30000,
  retries: 2,
  services: {
    ollamaUrl: process.env.OLLAMA_URL || 'http://localhost:11434',
    chromaUrl: process.env.CHROMA_URL || 'http://localhost:8000',
  },
  features: {
    semanticSearch: true,
    aiGeneration: true,
    documentProcessing: true,
  },
};

