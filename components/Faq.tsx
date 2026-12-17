import { faqs } from '@/lib/data';

export default function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="faq-grid">
          <div className="faq-intro">
            <h2 id="faq-title" className="h2">
              Questions clients ask first
            </h2>
            <p className="lead">
              Something else on your mind? Send it with your project details and we will answer it
              on the first call.
            </p>
          </div>
          {faqs.map((f) => (
            <article key={f.q} className="card card--lift faq-item">
              <h3 className="h3">{f.q}</h3>
              <p className="body-s">{f.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
