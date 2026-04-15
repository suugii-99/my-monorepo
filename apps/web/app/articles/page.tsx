'use client';

import { useEffect, useState } from 'react';
import type { Article } from '@shared/types';
import styles from './articles.module.css';

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch('http://localhost:1337/api/articles?populate=*');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setArticles(data.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  return (
    <div className={styles.container}>
      <h1>Knowledge Base - Artiklar</h1>
      
      {loading && <p>Laddar artiklar...</p>}
      {error && <p style={{ color: 'red' }}>Fel: {error}</p>}
      
      <div className={styles.articlesGrid}>
        {articles.map((article) => (
          <article key={article.documentId} className={styles.articleCard}>
            <h2>{article.title}</h2>
            {article.excerpt && <p className={styles.excerpt}>{article.excerpt}</p>}
            {article.author && <span className={styles.author}>Av {article.author}</span>}
          </article>
        ))}
      </div>

      {articles.length === 0 && !loading && (
        <p>Ingen artikel hittad</p>
      )}
    </div>
  );
}
