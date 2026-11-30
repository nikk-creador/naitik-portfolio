import { Link, useParams } from "react-router-dom";
import { BLOG_POSTS } from "../../data/Blog";
import ScrollReveal from "../common/ScrollReveal";

export function BlogDetail() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find(item => item.slug === slug);

  if (!post) {
    return <article className="frame section article"><Link to="/#blog">Back to writing</Link><h1>Post not found</h1></article>;
  }

  return (
    <article className="frame section article">
      <Link to="/#blog">Back to writing</Link>
      <ScrollReveal artwork={Boolean(post.sections)} range={[.03, .48]}>
        <header className={post.sections ? "note-header" : undefined}>
          {post.sections && <span className="label">Field note</span>}
          <h1>{post.title}</h1>
          <p>{post.desc}</p>
          <ul className="tags" aria-label="Topics">
            {post.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        </header>
      </ScrollReveal>
      {post.body.map((paragraph, index) => (
        <ScrollReveal key={index}><p>{paragraph}</p></ScrollReveal>
      ))}
      {post.sections?.map(section => (
        <ScrollReveal key={section.title}>
          <section className="note-section">
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        </ScrollReveal>
      ))}
      {post.snippets?.map(snippet => (
        <ScrollReveal key={snippet.title}>
          <section>
            <h2>{snippet.title}</h2>
            <pre tabIndex={0} aria-label={snippet.title}><code>{snippet.code}</code></pre>
          </section>
        </ScrollReveal>
      ))}
    </article>
  );
}
