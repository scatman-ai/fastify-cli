# Fastify CLI

## Quickstart

To quickly start using Fastify CLI, install it globally via npm:

```bash
npm install -g fastify-cli
```

Create a new Fastify project:

```bash
fastify generate my-fastify-app
cd my-fastify-app
npm install
```

Run the application:

```bash
fastify start app.js
```

## CLI Flags

- `--help`: Display help information about the CLI commands.
  
  Example:
  ```bash
  fastify --help
  ```

- `--version`: Display the version of Fastify CLI.
  
  Example:
  ```bash
  fastify --version
  ```

- `--watch`: Enable watch mode to restart the server on file changes.
  
  Example:
  ```bash
  fastify start app.js --watch
  ```

- `--pretty-logs`: Enable pretty logging output.
  
  Example:
  ```bash
  fastify start app.js --pretty-logs
  ```

## Troubleshooting FAQ

**Q: I get an error saying 'unknown command'. What should I do?**

A: Ensure that you have installed Fastify CLI globally using `npm install -g fastify-cli`.

**Q: My application is not restarting on file changes. How can I fix this?**

A: Make sure you are using the `--watch` flag when starting your application.

**Q: How can I see more detailed logs?**

A: Use the `--pretty-logs` flag to enable detailed logging output.