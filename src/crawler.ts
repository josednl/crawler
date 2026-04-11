import axios from 'axios';
import * as cheerio from 'cheerio';

export interface CrawlResult {
  url: string;
  title: string;
  links: string[];
}

export async function crawl(url: string): Promise<CrawlResult> {
  try {
    const response = await axios.get(url);
    const html = response.data;
    const $ = cheerio.load(html);

    const title = $('title').text().trim() || 'No Title Found';
    const links: string[] = [];

    // Find all 'a' tags and extract their href attributes
    $('a').each((_, element) => {
      const href = $(element).attr('href');
      if (href) {
        try {
          // Resolve relative URLs to absolute ones based on the target page URL
          const absoluteUrl = new URL(href, url).toString();
          if (!links.includes(absoluteUrl)) {
            links.push(absoluteUrl);
          }
        } catch {
          // Ignore invalid URLs or non-standard protocols
        }
      }
    });

    return {
      url,
      title,
      links
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch ${url}: ${error.message}`);
    }
    throw error;
  }
}
