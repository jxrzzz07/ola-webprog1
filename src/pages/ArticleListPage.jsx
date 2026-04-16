import Button from '../components/Button';
import ArticleList from '../components/ArticleList';
import articles from '../assets/article-content.js';

const ArticleListPage = () => {
  return (
    <div className="mx-auto w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
          Training Insights
        </p>
        <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
          Level Up Your Training with Simple, Effective Guidance
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
          Explore tips, strategies, and insights to help you train smarter, stay consistent, and get better results.
          From workout advice to nutrition basics, everything here is designed to support your fitness journey. You just need to show up
          and Make it Justified.
        </p>
        <div className="mt-6">
          <Button to="/">Back Home</Button>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Training Guides
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            Fitness Tips & Coaching Insights
          </h2>
        </div>

        <ArticleList articles={articles} />
      </section>
    </div>
  );
};

export default ArticleListPage;