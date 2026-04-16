import { Link } from 'react-router-dom';
import Button from './Button';

const ArticleList = ({ articles }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[...articles]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((article, index) => (
          <article key={article.name} className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
            <div className="relative flex aspect-4/3 items-center justify-center rounded-[1.25rem] overflow-hidden">
            <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover brightness-80 contrast-90 grayscale-[50%]"
            />

            <div className="absolute inset-0 bg-black/30" />
            </div>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Guide {String(index + 1).padStart(2, '0')}
            </p>

            <h3 className="mt-2 text-lg font-semibold text-zinc-900">{article.title}</h3>

            <p className="mt-3 text-sm leading-6 text-zinc-600">
              {article.content[0].substring(0, 150)}...
            </p>
            <Link
              to={
                article.name === 'guide-07'
                  ? '/guide-07-coming-soon'
                  : `/articles/${article.name}`
              }
            >
              <Button className="mt-4">View Guide</Button>
            </Link>
          </article>
        ))}
    </div>
  );
};

export default ArticleList;