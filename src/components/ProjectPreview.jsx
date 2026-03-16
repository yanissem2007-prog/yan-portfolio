const toneClasses = {
  sand: 'from-[#352f2b] via-[#181410] to-[#080808]',
  steel: 'from-[#22262d] via-[#121317] to-[#080808]',
  blue: 'from-[#202835] via-[#121722] to-[#070809]',
  smoke: 'from-[#232325] via-[#151517] to-[#070708]',
  graphite: 'from-[#1f2125] via-[#131416] to-[#070707]',
  dusk: 'from-[#272c37] via-[#12151b] to-[#070708]',
};

function ProjectPreview({ title, category, tagline, tone = 'steel', year }) {
  return (
    <div className={`relative h-full min-h-[300px] overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-br ${toneClasses[tone]}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.12),_transparent_34%)]" />
      <div className="absolute inset-0 grid-overlay opacity-50" />
      <div className="absolute left-4 right-4 top-4 flex items-center justify-between rounded-full border border-white/10 bg-black/20 px-4 py-2 text-[10px] uppercase tracking-fluid text-white/45 backdrop-blur-md">
        <span>{category}</span>
        <span>{year}</span>
      </div>
      <div className="absolute -right-12 top-28 rotate-90 font-display text-[clamp(2.8rem,7vw,5.6rem)] leading-none tracking-[-0.08em] text-white/[0.08]">
        {title}
      </div>
      <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-[22px] border border-white/10 bg-black/30 p-4 backdrop-blur-md">
          <p className="text-[10px] uppercase tracking-fluid text-white/40">Identity</p>
          <p className="mt-3 max-w-[220px] text-lg font-semibold leading-tight text-ivory">{title}</p>
        </div>
        <div className="rounded-[22px] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md">
          <p className="text-[10px] uppercase tracking-fluid text-white/40">Direction</p>
          <p className="mt-3 max-w-[220px] text-sm leading-6 text-white/66">{tagline}</p>
        </div>
      </div>
    </div>
  );
}

export default ProjectPreview;
