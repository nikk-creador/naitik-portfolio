import { Link } from "react-router-dom";
import { FIELD_NOTES, TECHNICAL_POSTS } from "../../data/Blog";

import ScrollReveal from "../common/ScrollReveal";

export default function WritingIndex() {
  return (
    <section id="blog" className="section writing" aria-labelledby="writing-title">
      <div className="frame chapter">
        <div className="chapter-heading"><ScrollReveal className="section-heading"><h2 id="writing-title">Writing</h2></ScrollReveal></div>
        <div className="chapter-content">
          <div className="notes-grid">
            {FIELD_NOTES.map(post => (
              <ScrollReveal key={post.slug} className="note-entry" artwork>
                <article>
                  <Link to={`/blog/${post.slug}`} aria-labelledby={`note-${post.slug}`}>
                    <p className="label">{post.tags[0]}</p>
                    <div>
                      <h3 id={`note-${post.slug}`}>{post.title}</h3>
                      <p>{post.desc}</p>
                    </div>
                    <span className="note-read">Read field note</span>
                  </Link>
                </article>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal><h3 className="archive-heading">Technical notes</h3></ScrollReveal>
          {TECHNICAL_POSTS.map(post => (
            <ScrollReveal key={post.slug}>
              <Link className="post-link" to={`/blog/${post.slug}`}>
                <strong>{post.title}</strong>
                <span className="label">{post.tags[0]}</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
