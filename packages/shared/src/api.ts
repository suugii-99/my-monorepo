export async function fetchArticles(apiUrl: string = 'http://localhost:1337') {
  try {
    const response = await fetch(`${apiUrl}/api/articles?populate=*&pagination[limit]=100`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    throw error;
  }
}

export async function fetchArticleBySlug(slug: string, apiUrl: string = 'http://localhost:1337') {
  try {
    const response = await fetch(
      `${apiUrl}/api/articles?filters[slug][$eq]=${slug}&populate=*`
    );
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data.data?.[0] || null;
  } catch (error) {
    console.error('Failed to fetch article:', error);
    throw error;
  }
}
