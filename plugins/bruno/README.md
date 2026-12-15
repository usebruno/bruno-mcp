# Bruno for Claude

Work with your [Bruno](https://www.usebruno.com) API collections from Claude. Claude can list your collections, read and edit requests and environments, run single requests, and run whole collections, while everything stays as plain files on your machine.

## Install

```text
/plugin install bruno --marketplace usebruno/bruno-mcp
```

Requires Node.js 20.12 or later. Run `/mcp` to check that the `bruno` server is connected.

## What it does

The plugin adds one MCP server, `bruno`, with tools to:

- list collections, requests, folders, and environments
- read a request's full definition
- execute a request, or run a collection or part of it, through the Bruno CLI
- create collections, write, move, and delete requests, and edit scripts and environment variables

The full tool list is in the [main README](https://github.com/usebruno/bruno-mcp#tools).

## What it runs and sends

- One local process: the [`@usebruno/mcp`](https://www.npmjs.com/package/@usebruno/mcp) package from npm, pinned to an exact version and downloaded on first start.
- It reads and writes only the Bruno collections it discovers: the collection or workspace that contains the folder Claude Code was started in, otherwise the ones recently opened in the Bruno desktop app.
- It sends HTTP requests only when you ask Claude to execute a request or run a collection, and only to the URLs defined in your collections.
- It sends no telemetry.

Secret environment values are redacted when read and are never written to disk. See [What ends up in tool output](https://github.com/usebruno/bruno-mcp#what-ends-up-in-tool-output) for details.

## Support

Report issues at [github.com/usebruno/bruno-mcp/issues](https://github.com/usebruno/bruno-mcp/issues).

## License

MIT
