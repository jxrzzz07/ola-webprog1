import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchArticleBySlug } from '../services/ArticleService';

const ArticlePage = () => {
  const { name } = useParams();

  const [article, setArticle] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadArticle = async () => {
      try {
        const { data } = await fetchArticleBySlug(name);

        setArticle(data);
      } catch (err) {
        setError('Article not found.');
      }
    };

    loadArticle();
  }, [name]);

  if (error) {
    return (
      <section className="mx-auto max-w-[900px] px-4 py-12">
        <div className="rounded-[14px] border-2 border-zinc-900 bg-white p-8 shadow-[6px_6px_0_#18181b]">
          <h1 className="text-3xl font-black">Article Not Found</h1>
          <p className="mt-3 text-zinc-600">{error}</p>

          <Link
            to="/articles"
            className="mt-6 inline-flex rounded-lg bg-zinc-900 px-5 py-2 text-xs font-black uppercase tracking-[0.18em] text-white"
          >
            Back to Articles
          </Link>
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section className="mx-auto max-w-[900px] px-4 py-12">
        <p className="font-bold text-zinc-600">Loading article...</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[900px] px-4 py-12">
      <article className="rounded-[14px] border-2 border-zinc-900 bg-white p-8 shadow-[6px_6px_0_#18181b]">
        <Link
          to="/articles"
          className="inline-flex rounded-lg border-2 border-zinc-900 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-zinc-900"
        >
          ← Back
        </Link>

        <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
          {article.author}
        </p>

        <h1 className="mt-3 text-4xl font-black text-zinc-900">
          {article.title}
        </h1>

        <p className="mt-4 text-lg leading-8 text-zinc-600">
          {article.preview}
        </p>

        <div className="mt-8 space-y-5">
          {article.paragraphs?.map((paragraph, index) => (
            <p key={index} className="text-base leading-8 text-zinc-700">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </section>
  );
};

export default ArticlePage;