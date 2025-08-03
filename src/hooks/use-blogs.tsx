import { Blog } from "@/lib/types";
import { useState, useEffect } from "react";
import Parser from "rss-parser";

export function useBlogs(nBlogs: number = 3) {
  const username = "sneharshbelsare";
  const nChars = 120;

  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username) {
      setBlogs([]);
      return;
    }

    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchblogs() {
      setLoading(true);
      setError(null);

      try {
        // Medium RSS feed URL
        const feedUrl = `https://medium.com/feed/@${username}`;
        // Use a CORS proxy if necessary
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(
          feedUrl
        )}`;

        // Fetch raw RSS XML
        const response = await fetch(proxyUrl, { signal });
        if (!response.ok) {
          throw new Error(`Network response was not ok (${response.status})`);
        }
        const xml = await response.text();

        // Parse RSS XML
        const parser = new Parser();
        let feed = await parser.parseString(xml);

        // Map items to desired shape
        const newblogs = feed.items.map((item) => {
          const title = item.title || "";
          const link = item.link || "";

          const date = item.isoDate
            ? new Date(item.isoDate)
            : item.pubDate
            ? new Date(item.pubDate)
            : null;

          // Extract first image from content or summary
          const html = item["content:encoded"] || "";
          const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);
          const image = imgMatch ? imgMatch[1] : "";

          // Extract text-only body snippet (first nChars chars)
          const text = html.replace(/<[^>]+>/g, " ").trim();
          const body =
            text.length > nChars ? text.slice(0, nChars) + "…" : text;

          return { title, link, image, date, body };
        });

        setBlogs(newblogs.slice(0, nBlogs));
      } catch (err) {
        setError(`${err}`);
      } finally {
        setLoading(false);
      }
    }

    fetchblogs();
    return () => controller.abort();
  }, [username]);

  return { blogs, loading, error };
}
