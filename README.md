# Crawler CLI

A simple and efficient web crawler built with TypeScript, Node.js, and Cheerio.

## Features

- **URL Validation**: Uses Zod to ensure the provided URL is valid.
- **Robots.txt Compliance**: Checks `robots.txt` before crawling to respect site rules.
- **User-Agent**: Identifies itself with a modern Chrome-like User-Agent to avoid access blocks.
- **Title Extraction**: Extracts the `<title>` of the target page.
- **Link Discovery**: Collects all unique hyperlinks found on the page and converts them to absolute URLs.
- **CLI Interface**: Easy-to-use command-line interface powered by Commander.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/josednl/crawler.git
   cd crawler
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

The project needs to be compiled before running:

```bash
npm run build
npm start -- <url>
```

Example:
```bash
npm start -- https://example.com
```

### Running Tests

This project uses Jest for testing. To run the test suite:

```bash
npm test
```

## Technologies Used

- [TypeScript](https://www.typescriptlang.org/)
- [Axios](https://axios-http.com/) - For HTTP requests.
- [Cheerio](https://cheerio.js.org/) - For HTML parsing.
- [Commander](https://github.com/tj/commander.js/) - For CLI command handling.
- [Zod](https://zod.dev/) - For schema validation.
- [Jest](https://jestjs.io/) - For testing.

## License

This project is licensed under the [ISC License](LICENSE).
