import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchPublicArticles } from '../services/ArticleService';

const ArticleListPage = () => {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const { data } = await fetchPublicArticles();

        setArticles(data);
      } catch (err) {
        setError('Failed to load articles.');
      }
    };

    loadArticles();
  }, []);

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-[11px] font-black uppercase tracking-[0.35em] text-zinc-500">
          MJ Lifting Club
        </p>

        <h1 className="mt-3 text-4xl font-black text-zinc-900">
          Articles
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600">
          Read active fitness and training articles managed from the dashboard.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border-2 border-red-500 bg-red-50 p-4 font-bold text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article._id}
            className="rounded-[14px] border-2 border-zinc-900 bg-white p-6 shadow-[6px_6px_0_#18181b]"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
              {article.author || 'MJ Lifting Club'}
            </p>

            <h2 className="mt-3 text-2xl font-black text-zinc-900">
              {article.title}
            </h2>

            <p className="mt-3 text-sm leading-6 text-zinc-600">
              {article.preview}
            </p>

            <Link
              to={`/articles/${article.slug}`}
              className="mt-5 inline-flex rounded-lg bg-zinc-900 px-5 py-2 text-xs font-black uppercase tracking-[0.18em] text-white"
            >
              Read More
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ArticleListPage;