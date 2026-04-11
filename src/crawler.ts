import axios from 'axios';
import * as cheerio from 'cheerio';
import robotsParserImport from 'robots-parser';

// Handle CJS/ESM interop for robots-parser
const robotsParser = (robotsParserImport as any).default || robotsParserImport;

export interface CrawlResult {
  url: string;
  title: string;
  links: string[];
}

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36';

/**
 * Checks if the crawler is allowed to crawl the given URL based on robots.txt.
 * Returns true if allowed, false otherwise.
 */
async function isAllowed(url: string): Promise<boolean> {
  try {
    const urlObj = new URL(url);
    const robotsUrl = `${urlObj.origin}/robots.txt`;
    const response = await axios.get(robotsUrl, { 
      headers: { 'User-Agent': USER_AGENT },
      validateStatus: (status) => status < 500 // Accept 404 as "allowed all"
    });

    if (response.status === 404) return true;

    const robots = robotsParser(robotsUrl, response.data);
    return robots.isAllowed(url, USER_AGENT) ?? true;
  } catch {
    // If robots.txt fetch fails (e.g., connection error), assume allowed as fallback
    return true;
  }
}

export async function crawl(url: string): Promise<CrawlResult> {
  // Respect robots.txt
  if (!(await isAllowed(url))) {
    throw new Error(`Crawling disallowed by robots.txt for: ${url}`);
  }

  try {
    const response = await axios.get(url, {
      headers: { 'User-Agent': USER_AGENT }
    });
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
