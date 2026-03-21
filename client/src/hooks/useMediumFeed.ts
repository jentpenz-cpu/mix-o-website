import { useState, useEffect } from 'react';

export interface MediumArticle {
  id: string;
  title: string;
  description: string;
  link: string;
  pubDate: string;
  author: string;
  thumbnail?: string;
}

export function useMediumFeed(username: string) {
  const [articles, setArticles] = useState<MediumArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMediumFeed = async () => {
      try {
        setLoading(true);
        // Using Medium's RSS feed endpoint
        const feedUrl = `https://medium.com/feed/@${username}`;
        
        // Try multiple CORS proxies
        const proxies = [
          `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`,
          `https://cors-anywhere.herokuapp.com/${feedUrl}`,
        ];

        let response = null;
        let lastError = null;

        for (const proxyUrl of proxies) {
          try {
            const res = await fetch(proxyUrl, {
              headers: {
                'Accept': 'application/json',
              },
            });
            
            if (res.ok) {
              response = res;
              break;
            }
          } catch (e) {
            lastError = e;
            continue;
          }
        }

        if (!response) {
          throw lastError || new Error('Failed to fetch feed from all proxies');
        }

        const data = await response.json();
        
        // Handle RSS2JSON format
        if (data.items && Array.isArray(data.items)) {
          const parsedArticles: MediumArticle[] = data.items.slice(0, 6).map((item: any) => ({
            id: item.link || item.guid,
            title: item.title || '',
            description: (item.description || item.content || '')
              .replace(/<[^>]*>/g, '')
              .substring(0, 150)
              .trim() + '...',
            link: item.link || '',
            pubDate: item.pubDate || item.published || new Date().toISOString(),
            author: item.author || username,
            thumbnail: item.thumbnail || item.image,
          }));

          setArticles(parsedArticles);
          setError(null);
        } else {
          throw new Error('Unexpected response format');
        }
      } catch (err) {
        console.error('Medium feed error:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch Medium feed');
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };

    if (username) {
      fetchMediumFeed();
    }
  }, [username]);

  return { articles, loading, error };
}
