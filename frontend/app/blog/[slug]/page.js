export async function generateMetadata({ params }) {
  let { slug } = await params;
  slug = decodeURIComponent(slug);
  
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/blogs/get`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slug }),
    cache: 'no-store'
  });
  
  const data = await res.json();
  const blog = data.success ? data.data : null;

  if (!blog) {
    return { title: 'Blog Not Found | Quikwink' };
  }

  const imageUrl = blog.thumbnail || blog.coverImage;

  return {
    title: `${blog.title} | Quikwink Agency`,
    description: blog.excerpt || 'Read the latest insights and automation guides.',
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: imageUrl ? [{ url: imageUrl }] : [],
    }
  };
}

export default async function BlogDetail({ params }) {
  let { slug } = await params;
  slug = decodeURIComponent(slug);
  
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000'}/api/blogs/get`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slug }),
    cache: 'no-store'
  });
  
  const data = await res.json();
  const blog = data.success ? data.data : null;

  if (!blog) return <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Blog post not found.</div>;

  const imageUrl = blog.thumbnail || blog.coverImage;

  return (
    <main>
      <article className="section" style={{ minHeight: '80vh', paddingTop: '8rem' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          {imageUrl && (
            <div style={{ width: '100%', height: '400px', backgroundColor: '#333', borderRadius: '1rem', marginBottom: '3rem', overflow: 'hidden' }}>
              <img src={imageUrl} alt={blog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
             {blog.tags?.map(tag => (
               <span key={tag} style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', color: 'var(--primary)', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>{tag}</span>
             ))}
          </div>
          <h1 style={{ marginBottom: '2rem', color: '#fff' }}>{blog.title}</h1>
          <p style={{ color: '#6b7280', marginBottom: '3rem', fontSize: '1rem' }}>Published on {blog.created_at ? new Date(blog.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'N/A'}</p>
          
          <div 
            style={{ color: '#d1d5db', lineHeight: 1.8, fontSize: '1.125rem' }}
            dangerouslySetInnerHTML={{ __html: blog.content }} 
          />
        </div>
      </article>
    </main>
  );
}
