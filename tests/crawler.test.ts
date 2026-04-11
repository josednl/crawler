import { jest, describe, it, expect } from '@jest/globals';
import axios from 'axios';
import { crawl } from '../src/crawler.js';

describe('crawler', () => {
  const allowAllRobots = 'User-Agent: *\nAllow: /';

  it('should extract title and links from a valid page', async () => {
    const html = `
      <html>
        <head><title>Test Page</title></head>
        <body>
          <a href="https://example.com/1">Link 1</a>
          <a href="/relative/path">Link 2</a>
        </body>
      </html>
    `;
    
    const spy = jest.spyOn(axios, 'get').mockImplementation(async (url: any) => {
      if (typeof url === 'string' && url.endsWith('/robots.txt')) {
        return { status: 200, data: allowAllRobots };
      }
      return { status: 200, data: html };
    });

    const result = await crawl('https://example.com');

    expect(result.title).toBe('Test Page');
    expect(result.links).toContain('https://example.com/1');
    expect(result.links).toContain('https://example.com/relative/path');
    
    spy.mockRestore();
  });

  it('should handle pages with no title', async () => {
    const html = '<html><body>No title here</body></html>';
    const spy = jest.spyOn(axios, 'get').mockImplementation(async (url: any) => {
      if (typeof url === 'string' && url.endsWith('/robots.txt')) {
        return { status: 200, data: allowAllRobots };
      }
      return { status: 200, data: html };
    });

    const result = await crawl('https://example.com');

    expect(result.title).toBe('No Title Found');
    
    spy.mockRestore();
  });

  it('should throw error when request fails', async () => {
    const spyGet = jest.spyOn(axios, 'get').mockImplementation(async (url: any) => {
      if (typeof url === 'string' && url.endsWith('/robots.txt')) {
        return { status: 200, data: allowAllRobots };
      }
      throw { message: 'Network Error', isAxiosError: true };
    });
    const spyIsAxiosError = jest.spyOn(axios, 'isAxiosError').mockReturnValue(true);

    await expect(crawl('https://example.com')).rejects.toThrow('Failed to fetch https://example.com: Network Error');
    
    spyGet.mockRestore();
    spyIsAxiosError.mockRestore();
  });

  it('should respect robots.txt and deny crawling if disallowed', async () => {
    // Mock robots.txt with a Disallow rule for our user agent
    const robotsTxt = `User-Agent: *\nDisallow: /private/`;
    
    const spy = jest.spyOn(axios, 'get').mockImplementation(async (url: any) => {
      if (typeof url === 'string' && url.endsWith('/robots.txt')) {
        return { status: 200, data: robotsTxt };
      }
      return { status: 200, data: '' };
    });

    await expect(crawl('https://example.com/private/')).rejects.toThrow(
      'Crawling disallowed by robots.txt for: https://example.com/private/'
    );

    spy.mockRestore();
  });
});
