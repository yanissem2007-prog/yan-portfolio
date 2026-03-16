import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import AnimatedButton from '../components/AnimatedButton';
import ProjectPreview from '../components/ProjectPreview';
import Reveal from '../components/Reveal';
import { projects } from '../data/siteContent';
import NotFoundPage from './NotFoundPage';

function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    if (!project) {
      document.title = 'Project Not Found | Yanis';
      return;
    }

    document.title = `${project.title} | Yanis`;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', project.description);
    }
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <motion.main
      className="section-shell pb-16 pt-32 md:pb-20 md:pt-36"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <Link
        to="/#work"
        className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-fluid text-white/52 transition hover:text-ivory"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Selected Work
      </Link>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-start">
        <Reveal className="surface-panel p-4 md:p-5">
          <ProjectPreview
            title={project.title}
            category={project.category}
            tagline={project.tagline}
            tone={project.tone}
            year={project.year}
          />
        </Reveal>

        <div className="space-y-6">
          <Reveal>
            <p className="eyebrow">{project.category}</p>
          </Reveal>
          <Reveal delay={0.04}>
            <h1 className="font-display text-[clamp(2.8rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.08em] text-ivory">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-base leading-7 text-white/64 md:text-lg">{project.description}</p>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold uppercase tracking-fluid text-white/52"
              >
                {item}
              </span>
            ))}
          </Reveal>

          <Reveal delay={0.16} className="grid gap-4 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric} className="surface-panel min-h-[128px] p-4">
                <p className="text-[10px] uppercase tracking-fluid text-white/35">Focus</p>
                <p className="mt-4 text-lg font-semibold leading-snug text-ivory">{metric}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal className="surface-panel p-6 md:p-8">
          <p className="text-[10px] uppercase tracking-fluid text-white/35">Project Frame</p>
          <div className="mt-6 space-y-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-fluid text-white/45">Challenge</h2>
              <p className="mt-3 text-sm leading-7 text-white/62 md:text-base">{project.challenge}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-fluid text-white/45">Solution</h2>
              <p className="mt-3 text-sm leading-7 text-white/62 md:text-base">{project.solution}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-fluid text-white/45">Outcome</h2>
              <p className="mt-3 text-sm leading-7 text-white/62 md:text-base">{project.outcome}</p>
            </div>
          </div>
        </Reveal>

        <Reveal className="surface-panel p-6 md:p-8" delay={0.05}>
          <p className="text-[10px] uppercase tracking-fluid text-white/35">Deliverables</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {project.deliverables.map((deliverable) => (
              <div key={deliverable} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                <p className="text-sm font-semibold leading-6 text-ivory">{deliverable}</p>
              </div>
            ))}
          </div>
          <div className="hairline mt-8" />
          <p className="mt-8 max-w-[540px] text-sm leading-7 text-white/60 md:text-base">
            This project page is designed as a premium case-study preview. It keeps the aesthetic sharp while leaving space to expand with real visuals, outcomes and production details later.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <AnimatedButton to="/#contact">Start a Project</AnimatedButton>
            <AnimatedButton to="/#work" variant="secondary">
              View More Work
            </AnimatedButton>
          </div>
        </Reveal>
      </div>
    </motion.main>
  );
}

export default ProjectPage;
