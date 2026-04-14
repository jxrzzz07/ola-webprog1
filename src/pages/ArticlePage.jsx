import Button from '../components/Button';
import article1 from '../assets/plann.jpg';
import article2 from '../assets/consistent.jfif';
import article3 from '../assets/workout.jfif';
import article4 from '../assets/nutri.jfif';

const ArticlePage = () => {
  return (
    <div className="mx-auto w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
          Training Insights
        </p>
        <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
          Level up your training with simple, effective guidance
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
          Explore tips, strategies, and insights to help you train smarter, stay consistent, and get better results.
          From workout advice to nutrition basics, everything here is designed to support your fitness journey.
        </p>
        <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
          You only just need a proper guidance and a clear plan. You just have to Make it Justified!
        </p>
        <div className="mt-6">
          <Button to="/">Back Home</Button>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Featured Articles
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            Fitness Tips & Coaching Insights
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
            <img
              src={article1}
              alt="Article 1"
              className="h-44 w-full rounded-[1.25rem] object-cover"
            />
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Article 01
            </p>
            <h3 className="mt-2 text-lg font-semibold text-zinc-900">
              Strength Training Basics
            </h3>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Learn the fundamentals of building strength, improving form, and progressing safely in your workouts.
            </p>
            <Button className="mt-4">Read More</Button>
          </article>

          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
            <img
              src={article2}
              alt="Article 2"
              className="h-44 w-full rounded-[1.25rem] object-cover"
            />
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Article 02
            </p>
            <h3 className="mt-2 text-lg font-semibold text-zinc-900">
              How to Stay Consistent
            </h3>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Simple strategies to build discipline, stay motivated, and stick to your training routine.
            </p>
            <Button className="mt-4">Read More</Button>
          </article>

          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
            <img
              src={article3}
              alt="Article 3"
              className="h-44 w-full rounded-[1.25rem] object-cover"
            />
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Article 03
            </p>
            <h3 className="mt-2 text-lg font-semibold text-zinc-900">
              Workout Program Structure
            </h3>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Understand how effective programs are built to help you train smarter and see better results.
            </p>
            <Button className="mt-4">Read More</Button>
          </article>

          <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
            <img
              src={article4}
              alt="Article 4"
              className="h-44 w-full rounded-[1.25rem] object-cover"
            />
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Article 04
            </p>
            <h3 className="mt-2 text-lg font-semibold text-zinc-900">
              Basic Nutrition Guidance
            </h3>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Learn the basics of fueling your body to support training, recovery, and overall progress.
            </p>
            <Button className="mt-4">Read More</Button>
          </article>
        </div>
      </section>
    </div>
  );
};

export default ArticlePage;