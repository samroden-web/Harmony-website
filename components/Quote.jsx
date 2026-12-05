import { getQuote } from '@/data/quotes';

export default function Quote({ id }) {
  const q = getQuote(id);
  return (
    <figure className="quote">
      <blockquote>
        <p>{q.text}</p>
      </blockquote>
      <figcaption>
        {q.source}, {q.date}
      </figcaption>
    </figure>
  );
}
