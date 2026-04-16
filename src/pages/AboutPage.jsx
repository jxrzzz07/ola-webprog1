import Button from '../components/Button';
import back from '../assets/frontt.jpg';
import grid from '../assets/merch01.png';
import grid1 from '../assets/merch02.png';
import grid2 from '../assets/merch03.png';
import grid3 from '../assets/merch04.png';


const AboutPage = () => {
  return (
    <div className="mx-auto w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-3">
            <img
              src={back}
              alt="Creative desk setup"
              className="h-full min-h-[320px] w-full rounded-[1.25rem] object-cover"
            />
          </div>

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              About Section
            </p>

            <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
              Built for Real Progress and Make it Justified.
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
              MJ Lifting Club is an online coaching platform designed to help you train smarter, stay consistent, and achieve real results, no matter where you are. <br></br>
              This isn’t just about workouts. It’s about having a clear plan, proper guidance, and the accountability you need to keep moving forward. Each program is structured to fit your goals, whether you're building strength, improving your physique, or simply becoming more disciplined with your training.
              With personalized coaching, structured programs, and ongoing support, you’re not training alone—you’re training with purpose.
            </p>

            {/* <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
              With reusable buttons, section headings, and card blocks, the page
              becomes easier to maintain and more flexible when you need to add
              new information later.
            </p> */}

            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/" variant="primary">
                Back Home
              </Button>
              <Button to="/articles">Open Articles</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Coaching Approach
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            How I Help You Improve
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">PERSONALIZED</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Training built around your goals, level, and lifestyle.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">STRUCTURED</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Clear programs designed for consistent progress.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">GUIDED</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              Ongoing support to keep you accountable and improving.
            </p>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-2xl font-bold text-zinc-900">SUSTAINABLE</p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
              No shortcuts, just results you can maintain long-term.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              How it Works
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
              Coaching Services
            </h2>

            <div className="mt-6 space-y-4">
              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">
                  Nutrition Guidance
                  </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Learn how to fuel your body the right way. Simple, flexible nutrition advice to support
                  your training, recovery, and overall results.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">
                  1 on 1 Coaching / Online Coaching
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Train with guidance, not guesswork. Get ongoing support, feedback, and accountability to make
                  sure you stay consistent and keep ongoing.
                </p>
              </article>

              <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                <h3 className="text-lg font-semibold text-zinc-900">
                  Workout Programs
                  </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Follow proven training plans designed to build strength, improve performance, and help you stay consistent.
                  No guesswork, just a clear path to progress.
                </p>
              </article>
            </div>
          </div>

          <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Merch Drop
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <img
                src={grid}
                alt="Gym 1"
                className="aspect-square rounded-[1.25rem] object-cover"
              />
              <img
                src={grid1}
                alt="Gym 2"
                className="aspect-square rounded-[1.25rem] object-cover"
              />
              <img
                src={grid2}
                alt="Gym 3"
                className="aspect-square rounded-[1.25rem] object-cover"
              />
              <img
                src={grid3}
                alt="Gym 4"
                className="aspect-square rounded-[1.25rem] object-cover"
              />
            </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/view-merch">
                  View Merch
                </Button>
              </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;