import Button from '../components/Button';
import gymImg from '../assets/gymm.png';
import gym1 from '../assets/nutrition.jpg';
import gym2 from '../assets/coaching.jpg';
import gym3 from '../assets/plann.jpg';


const HomePage = () => {
  return (
    <div className="mx-auto w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.28em] text-zinc-400">
              Make it Justified
            </p>

            <h1 className="max-w-md text-3xl font-bold leading-tight text-zinc-900">
              Welcome to MJ Lifting Club
            </h1>

            <p className="mt-4 max-w-md text-xs leading-6 text-zinc-500">
              Build strength, stay consistent, and train with purpose. Your go-to space for effective workouts, real progress, and a stronger version of you.
            </p>

            <div className="mt-5">
              <Button to="/about" variant="primary">
                Start Training
              </Button>
            </div>
          </div>

<div className="rounded-[1.5rem] border-2 border-2 border-zinc-300 bg-zinc-100 p-4">
          <img
            src={gymImg}
            alt="Gym"
            className="h-full min-h-[180px] w-full rounded-[1.25rem] object-cover"
          />
        </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="mb-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-zinc-400">
            KPI Section
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            Fitness Overview
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border-2 border-zinc-500 bg-zinc-100 px-4 py-3">
            <p className="text-xl font-bold text-zinc-900">9</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Active Clients
            </p>
          </div>

          <div className="rounded-2xl border-2 border-zinc-500 bg-zinc-100 px-4 py-3">
            <p className="text-xl font-bold text-zinc-900">19</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Clients Trained
            </p>
          </div>

          <div className="rounded-2xl border-2 border-zinc-500 bg-zinc-100 px-4 py-3">
            <p className="text-xl font-bold text-zinc-900">02</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Years Coaching Experience
            </p>
          </div>

          <div className="rounded-2xl border-2 border-zinc-500 bg-zinc-100 px-4 py-3">
            <p className="text-xl font-bold text-zinc-900">04</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Years of Lifting
            </p>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-100 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="mb-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-zinc-400">
            Coaching Services
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
            Start Your Fitness Journey
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
<article className="rounded-2xl border-2 border-zinc-300 bg-zinc-100 p-3">
  <div className="aspect-[4/3] overflow-hidden rounded-[1rem]">
    <img src={gym1} className="h-full w-full object-cover" />
  </div>

  <h3 className="mt-3 text-sm font-semibold text-zinc-900">
    Nutrition Guidance
  </h3>

  <p className="mt-1 text-xs text-zinc-500">
    Personalized meal plans to support your fitness goals.
  </p>

  <Button to="/about" variant="primary" className="mt-4">
    View More
  </Button>
</article>


<article className="rounded-2xl border-2 border-zinc-300 bg-zinc-100 p-3">
  <div className="aspect-[4/3] overflow-hidden rounded-[1rem]">
    <img src={gym2} className="h-full w-full object-cover" />
  </div>

  <h3 className="mt-3 text-sm font-semibold text-zinc-900">
    1 on 1 Coaching
  </h3>

  <p className="mt-1 text-xs text-zinc-500">
    Train with expert guidance tailored to your needs.
  </p>

  <Button to="/about" variant="primary" className="mt-4">
    View More
  </Button>
</article>


<article className="rounded-2xl border-2 border-zinc-300 bg-zinc-100 p-3">
  <div className="aspect-[4/3] overflow-hidden rounded-[1rem]">
    <img src={gym3} className="h-full w-full object-cover" />
  </div>

  <h3 className="mt-3 text-sm font-semibold text-zinc-900">
    Weekly Workout Plan
  </h3>

  <p className="mt-1 text-xs text-zinc-500">
    Structured routines to keep you consistent every week.
  </p>

  <Button to="/about" variant="primary" className="mt-4">
    View More
  </Button>
</article>
        </div>
      </section>
    </div>
  );
};

export default HomePage;