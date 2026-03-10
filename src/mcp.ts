import {McpServer} from "@modelcontextprotocol/sdk";

export const mcpServer = new McpServer({
    port: 8080,
    host: "localhost",
    protocol: "http",
});