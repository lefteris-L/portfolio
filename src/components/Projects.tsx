import Project from './Project';

const Projects = () => (
  <section
    id="projects"
    className="section mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    aria-label="Selected projects"
  >
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
        Projects
      </h2>
    </div>
    <div>
      <ul className="group/list">
        <Project
          href='https://flixmap.app'
          name='FlixMap'
          description='Netflix availability checker that helps users discover which countries have specific movies and TV shows available on Netflix, with trending searches powered by Redis cache.'
          skills={['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Redis', 'Vercel']}
          src='/flixmap.png'
        />
        <Project
          href='https://chat-gpt-api-l2r6.onrender.com/'
          name='AI Article Summarizer'
          description='Web app for summarizing articles retrieved from URLs into
          comprehensive 2-3 paragraph text using the power of language
          models.'
          skills={['React', 'OpenAI API', 'Tailwind CSS']}
          src='/sumz.png'
        />
      </ul>
    </div>
  </section>
);
export default Projects;
