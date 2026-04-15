export default function Home() {
  return (
    <div style={{ minHeight: '100vh', padding: '2rem', backgroundColor: '#0f172a' }}>
      <main style={{ maxWidth: '1200px', margin: '0 auto', color: '#f1f5f9' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem', color: '#60a5fa', fontWeight: 'bold' }}>
          Knowledge Base
        </h1>
        
        <p style={{ fontSize: '1.2rem', marginBottom: '3rem', color: '#cbd5e1' }}>
          Discover articles and information across all platforms
        </p>

        <div style={{ marginBottom: '2rem' }}>
          <a href="/articles" style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#3b82f6',
            color: 'white',
            borderRadius: '6px',
            textDecoration: 'none',
            fontSize: '1rem',
            fontWeight: 'bold',
            transition: 'background-color 0.2s'
          }}>
            View All Articles →
          </a>
        </div>

        <div style={{
          backgroundColor: '#1e293b',
          padding: '2rem',
          borderRadius: '8px',
          border: '1px solid #334155'
        }}>
          <h2 style={{ color: '#60a5fa', marginBottom: '1rem' }}>About This Project</h2>
          <p style={{ color: '#cbd5e1', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            This project was created as part of a workshop where we built a fullstack monorepo using Turborepo, React Native, and Strapi. The goal was to understand how multiple apps can share code and run together in the same repository.
          </p>
          <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>
            Browse the articles below to see data being fetched from our Strapi backend and displayed across both web and mobile applications.
          </p>
        </div>
      </main>
    </div>
  );
}
