import axios from 'axios';

export interface CrawlResult {
  url: string;
  title: string;
  links: string[];
}

export async function crawl(url: string): Promise<CrawlResult> {
  try {
    const response = await axios.get(url);
    const html = response.data;
    
    // Logic for extraction will go here
    return {
      url,
      title: '', // Temporary
      links: []   // Temporary
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch ${url}: ${error.message}`);
    }
    throw error;
  }
}
