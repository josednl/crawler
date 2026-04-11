import { Command } from 'commander';
import { crawl } from './crawler.js';
import { z } from 'zod';

const program = new Command();

const urlSchema = z.string().url({ message: 'Invalid URL provided' });

program
  .name('crawler')
  .description('A simple TypeScript crawler CLI')
  .version('1.0.0');

// Entry point for the crawler CLI application
program
  .argument('<url>', 'URL to crawl')
  .action(async (url) => {
    try {
      // Validate the input URL using the Zod schema
      const validatedUrl = urlSchema.parse(url);
      console.log(`Crawling: ${validatedUrl}...`);
      const result = await crawl(validatedUrl);
      
      // Output the formatted crawl results to the console
      console.log('\n--- CRAWL RESULT ---');
      console.log(`URL: ${result.url}`);
      console.log(`Title: ${result.title}`);
      console.log(`Links (${result.links.length}):`);
      result.links.forEach(link => console.log(` - ${link}`));
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        const message = error.issues[0]?.message ?? 'Invalid input';
        console.error(`Validation Error: ${message}`);
      } else if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
      } else {
        console.error('An unknown error occurred.');
      }
      process.exit(1);
    }
  });

program.parse(process.argv);
