import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  ArrowUp,
  Copy,
  Check,
  Search,
  Terminal,
  Code2,
  Server,
  Wrench,
  Command,
  CornerDownLeft,
  X,
  GitBranch,
  GraduationCap,
  Layers,
  Send,
} from 'lucide-react';

const PROFILE = {
  brand: 'jhonatas.dev',
  name: 'Jhonatas de Araújo',
  email: 'jhonatasdev@proton.me',
  github: 'https://github.com/JhonatassDevv',
  linkedin: 'https://www.linkedin.com/in/jhonatas-de-ara%C3%BAjo-saraiva-5053713a2/',
};

/*
 * Quando concluir um projeto, basta trocar `wip: false` e preencher:
 * {
 *   id: '01',
 *   wip: false,
 *   title: 'Nome do Projeto',
 *   category: 'Web App',
 *   status: 'Concluído',
 *   summary: 'Resumo direto do que o projeto resolve.',
 *   stack: ['React', 'TypeScript', 'Tailwind CSS'],
 *   repoUrl: 'https://github.com/JhonatassDevv/repo',
 *   liveUrl: 'https://seu-projeto.netlify.app',
 * }
 */
const PROJECTS = [
  {
    id: 'SLOT_01',
    wip: true,
    stage: 1, // 0 = Spec, 1 = Código, 2 = Deploy
    status: 'Em construção',
    branch: 'feat/projeto-01',
    title: 'Aplicação em desenvolvimento',
    summary:
      'Projeto em fase de implementação. Código, arquitetura e demo serão publicados aqui assim que estiver estável.',
  },
  {
    id: 'SLOT_02',
    wip: true,
    stage: 0,
    status: 'Em construção',
    branch: 'feat/projeto-02',
    title: 'Novo projeto no forno',
    summary:
      'Em fase de planejamento e prototipagem antes de abrir o repositório e liberar a versão navegável.',
  },
  {
    id: 'SLOT_03',
    wip: true,
    stage: 0,
    status: 'Em breve',
    branch: 'queue/slot-03',
    title: 'Espaço reservado',
    summary:
      'Reservado para o próximo estudo de caso completo, com foco em código limpo, performance e uso real.',
  },
];

const PIPELINE_STEPS = ['Spec', 'Código', 'Deploy'];

// Deixe aqui apenas as ferramentas que você realmente usa hoje
const SKILL_GROUPS = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['HTML / CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'Backend & Automação',
    icon: Server,
    items: ['Python', 'n8n'],
  },
  {
    title: 'Infra & Fluxo',
    icon: Wrench,
    items: ['Git / GitHub', 'VS Code', 'Vercel', 'Netlify'],
  },
];

const TIMELINE = [
  {
    period: '2025 — Atual',
    kind: 'Graduação',
    role: 'Análise e Desenvolvimento de Sistemas',
    place: 'Uniube · Curso Superior Tecnológico',
    note: 'Aprofundando fundamentos de engenharia de software, lógica, bancos de dados e desenvolvimento web.',
    tag: 'Em andamento',
    active: true,
    icon: GraduationCap,
  },
  {
    period: 'Atual',
    kind: 'Prática',
    role: 'Desenvolvimento Web & Projetos Próprios',
    place: 'Estudo contínuo & construção de portfólio',
    note: 'Transformando teoria em código real, interfaces responsivas e automações enxutas.',
    tag: 'Aberto a vagas',
    active: false,
    icon: Layers,
  },
  {
    period: 'Aos 17 anos',
    kind: 'Origem',
    role: 'Fundamentos de Programação',
    place: 'Ampli Educacional',
    note: 'Primeiro contato estruturado com lógica, algoritmos e desenvolvimento web — o ponto de partida na área.',
    tag: 'Concluído',
    active: false,
    icon: Code2,
  },
];

function App() {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const searchInputRef = useRef(null);
  const copyTimerRef = useRef(null);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const paletteActions = [
    {
      id: 'proj',
      label: 'Ir para Projetos',
      hint: '#projetos',
      run: () => {
        document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'stack',
      label: 'Ir para Stack & Ferramentas',
      hint: '#stack',
      run: () => {
        document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'sobre',
      label: 'Ir para Sobre',
      hint: '#sobre',
      run: () => {
        document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'trajetoria',
      label: 'Ir para Trajetória',
      hint: '#trajetoria',
      run: () => {
        document.getElementById('trajetoria')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'email',
      label: copied ? 'E-mail copiado!' : 'Copiar e-mail',
      hint: PROFILE.email,
      run: () => handleCopyEmail(),
    },
    {
      id: 'github',
      label: 'Abrir GitHub',
      hint: 'externo',
      external: true,
      run: () => window.open(PROFILE.github, '_blank', 'noreferrer'),
    },
    {
      id: 'linkedin',
      label: 'Abrir LinkedIn',
      hint: 'externo',
      external: true,
      run: () => window.open(PROFILE.linkedin, '_blank', 'noreferrer'),
    },
  ];

  const filteredActions = paletteActions.filter((item) =>
    `${item.label} ${item.hint}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (isPaletteOpen) {
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [isPaletteOpen]);

  const executeAction = (action) => {
    if (!action) return;
    action.run();
    setIsPaletteOpen(false);
  };

  const handlePaletteKeyDown = (e) => {
    if (!filteredActions.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredActions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredActions.length) % filteredActions.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeAction(filteredActions[activeIndex] || filteredActions[0]);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-zinc-800 selection:text-white relative overflow-x-clip">
      {/* Grid sutil de fundo no topo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-engineering-grid"
      />

      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-40 h-16 bg-[#09090b]/80 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-6 h-full flex items-center justify-between">
          <a
            href="#topo"
            className="inline-flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-zinc-100 hover:text-white transition-colors"
          >
            <Terminal className="w-4 h-4 text-zinc-400" />
            <span>{PROFILE.brand}</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
            <a href="#projetos" className="hover:text-zinc-100 transition-colors">
              Projetos
            </a>
            <a href="#stack" className="hover:text-zinc-100 transition-colors">
              Stack
            </a>
            <a href="#sobre" className="hover:text-zinc-100 transition-colors">
              Sobre
            </a>
            <a href="#trajetoria" className="hover:text-zinc-100 transition-colors">
              Trajetória
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaletteOpen(true)}
              aria-label="Abrir navegação rápida"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-xs font-mono text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <Command className="w-3.5 h-3.5" />
              <span>Ctrl K</span>
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      <main id="topo" className="relative z-10 max-w-5xl mx-auto px-6">
        {/* 1. HERO */}
        <section className="pt-36 pb-24 md:pt-44 md:pb-28">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-4 mb-8">
              <div className="relative isolate w-14 h-14 rounded-full overflow-hidden border border-white/15 bg-zinc-900 flex items-center justify-center flex-shrink-0">
                {!imgError ? (
                  <img
                    src="/foto.jpg"
                    alt={PROFILE.name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                  />
                ) : (
                  <span className="font-mono text-sm font-semibold text-zinc-300">JS</span>
                )}
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs font-mono text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Disponível para oportunidades
              </div>
            </div>

            <p className="font-mono text-xs sm:text-sm text-zinc-500 uppercase tracking-widest mb-4">
              {PROFILE.name} · Web Developer
            </p>

            {/* Troque facilmente por qualquer uma das opções sugeridas */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.08] max-w-3xl mb-6">
              Interfaces rápidas.
              <span className="block text-zinc-500">Código que resolve.</span>
            </h1>

            <p className="text-base md:text-lg text-zinc-400 max-w-2xl leading-relaxed mb-10">
              Desenvolvo aplicações web diretas, responsivas e fáceis de manter — unindo{' '}
              <span className="text-zinc-200 font-medium">React, TypeScript</span> e código
              enxuto do rascunho ao deploy.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-colors"
              >
                Ver projetos
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/10 bg-white/[0.03] text-zinc-200 font-medium text-sm hover:bg-white/[0.08] hover:border-white/20 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">E-mail copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-zinc-400" />
                    <span>Copiar e-mail</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-zinc-400 hover:text-zinc-100 text-sm font-mono transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>
        </section>

        {/* 2. PROJETOS (LABORATÓRIO / EM CONSTRUÇÃO) */}
        <section id="projetos" className="py-20 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-2">
                01 / Projetos
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Projetos em construção
              </h2>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              Acompanhar no GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROJECTS.map((project) =>
              project.wip ? (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between p-6 rounded-2xl border border-dashed border-white/[0.14] bg-zinc-900/20 hover:bg-zinc-900/40 hover:border-white/25 transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5 font-mono text-[11px]">
                      <span className="text-zinc-500">{project.id}</span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        {project.status}
                      </span>
                    </div>

                    {/* Moldura visual técnica no lugar de print vazio */}
                    <div className="h-24 mb-5 rounded-xl border border-white/[0.07] bg-wip-hatch flex flex-col items-center justify-center gap-1.5 px-4 text-center">
                      <Terminal className="w-4 h-4 text-zinc-500" />
                      <span className="font-mono text-[11px] text-zinc-500">
                        $ build em andamento...
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-zinc-100 mb-2 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    {/* Etapa atual: Spec -> Código -> Deploy */}
                    <div className="grid grid-cols-3 gap-1.5 mb-5">
                      {PIPELINE_STEPS.map((step, index) => {
                        const isReached = index <= project.stage;
                        return (
                          <div key={step} className="space-y-1.5">
                            <div
                              className={`h-1 rounded-full transition-colors ${
                                isReached ? 'bg-zinc-200' : 'bg-white/[0.08]'
                              }`}
                            />
                            <span
                              className={`block font-mono text-[10px] ${
                                isReached ? 'text-zinc-300' : 'text-zinc-600'
                              }`}
                            >
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                      <span className="inline-flex items-center gap-1.5">
                        <GitBranch className="w-3.5 h-3.5" />
                        {project.branch}
                      </span>
                      <span className="text-zinc-600">Em breve</span>
                    </div>
                  </div>
                </article>
              ) : (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between p-6 rounded-2xl border border-white/[0.08] bg-zinc-900/40 hover:bg-zinc-900/70 hover:border-white/20 transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5 font-mono text-xs">
                      <span className="text-zinc-500">{project.id}</span>
                      <span className="px-2.5 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-300">
                        {project.status}
                      </span>
                    </div>

                    <p className="font-mono text-[11px] text-zinc-500 mb-1.5">
                      {project.category}
                    </p>
                    <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/[0.06] flex items-center gap-4 text-xs font-mono">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Código
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                        >
                          Demo
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            )}
          </div>
        </section>

        {/* 3. STACK CATEGORIZADA */}
        <section id="stack" className="py-20 border-t border-white/[0.08]">
          <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-2">
            02 / Stack
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-10">
            Ferramentas que uso no dia a dia
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SKILL_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="p-6 rounded-2xl border border-white/[0.08] bg-zinc-900/30 hover:border-white/15 transition-colors"
                >
                  <div className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-100 mb-5">
                    <Icon className="w-4 h-4 text-zinc-400" />
                    <span>{group.title}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. SOBRE */}
        <section id="sobre" className="py-20 border-t border-white/[0.08]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4">
              <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-2">
                03 / Sobre
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                Direto ao ponto
              </h2>
            </div>

            <div className="md:col-span-8 space-y-4">
              <p className="text-zinc-200 leading-relaxed text-base md:text-lg">
                Comecei na programação aos 17 anos, estudando os fundamentos de código e lógica na
                Ampli Educacional. A curiosidade virou rotina — e hoje sigo evoluindo na graduação
                em Análise e Desenvolvimento de Sistemas na Uniube.
              </p>
              <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                Meu foco é construir interfaces limpas, aplicações web funcionais e código fácil
                de ler. Prefiro entregar o que resolve o problema de verdade a complicar o que
                pode ser simples.
              </p>
            </div>
          </div>
        </section>

        {/* 5. TRAJETÓRIA (TIMELINE PERSONALIZADA) */}
        <section id="trajetoria" className="py-20 border-t border-white/[0.08]">
          <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-2">
            04 / Trajetória
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-12">
            Formação &amp; foco atual
          </h2>

          <div className="relative pl-8 sm:pl-10 space-y-5">
            {/* Trilho vertical em degradê */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] top-4 bottom-4 w-px bg-gradient-to-b from-emerald-500/50 via-white/15 to-transparent"
            />

            {TIMELINE.map((entry) => {
              const Icon = entry.icon;
              return (
                <div key={entry.role} className="relative group">
                  {/* Nó indicador na linha */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 sm:-left-10 top-6 flex h-6 w-6 items-center justify-center rounded-full border ${
                      entry.active
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : 'border-white/15 bg-[#09090b]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        entry.active
                          ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]'
                          : 'bg-zinc-500 group-hover:bg-zinc-300 transition-colors'
                      }`}
                    />
                  </span>

                  {/* Card da etapa */}
                  <div className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-zinc-900/30 hover:bg-zinc-900/55 hover:border-white/15 transition-all duration-200">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500">
                        <Icon className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{entry.period}</span>
                        <span className="text-zinc-700">·</span>
                        <span className="uppercase tracking-wider text-[10px]">{entry.kind}</span>
                      </div>

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                          entry.active
                            ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300'
                            : 'border-white/10 bg-white/[0.03] text-zinc-300'
                        }`}
                      >
                        {entry.tag}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                      {entry.role}
                    </h3>
                    <p className="text-sm text-zinc-300 mt-0.5">{entry.place}</p>
                    <p className="text-sm text-zinc-500 mt-2.5 leading-relaxed max-w-2xl">
                      {entry.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* 6. CONTATO E FOOTER */}
      <footer className="relative z-10 max-w-5xl mx-auto px-6 pt-10 pb-14">
        <div className="relative rounded-3xl border border-white/[0.09] bg-zinc-900/30 overflow-hidden p-8 sm:p-12 md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-footer-glow"
          />

          <div className="relative">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
                05 / Contato
              </p>
              <span className="text-zinc-700">·</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300/90">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Resposta rápida · Remoto / Brasil
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mb-4 max-w-xl leading-[1.1]">
              Bora tirar uma ideia do papel?
            </h2>
            <p className="text-zinc-400 mb-9 max-w-lg text-sm sm:text-base leading-relaxed">
              Aberto a oportunidades na área de tecnologia, projetos freelance e parcerias
              técnicas.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-mono text-sm font-medium hover:bg-white transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    E-mail copiado!
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    {PROFILE.email}
                    <Copy className="w-3.5 h-3.5 text-zinc-600 ml-1" />
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}?subject=Contato%20via%20Portf%C3%B3lio`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 bg-white/[0.03] text-zinc-200 hover:text-white hover:border-white/25 text-sm font-mono transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                Enviar e-mail
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 text-sm font-mono transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 text-sm font-mono transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Rodapé inferior */}
        <div className="pt-8 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <span>© 2026 JhonatasDEV</span>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsPaletteOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/10 hover:border-white/20 hover:text-zinc-200 transition-colors"
            >
              <Command className="w-3 h-3" />
              <span>Ctrl + K</span>
            </button>

            <a
              href="#topo"
              className="inline-flex items-center gap-1 hover:text-zinc-200 transition-colors"
            >
              Topo
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* COMMAND PALETTE (Ctrl+K / Cmd+K) */}
      {isPaletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navegação rápida"
          className="fixed inset-0 z-50 flex items-start justify-center pt-[16vh] px-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setIsPaletteOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#111113] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-zinc-500 flex-shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handlePaletteKeyDown}
                placeholder="Ir para seção, copiar e-mail ou abrir links..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsPaletteOpen(false)}
                aria-label="Fechar"
                className="p-1 text-zinc-500 hover:text-zinc-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2 max-h-72 overflow-y-auto">
              {filteredActions.length === 0 ? (
                <p className="py-6 text-center text-xs font-mono text-zinc-500">
                  Nenhum comando encontrado.
                </p>
              ) : (
                filteredActions.map((action, index) => (
                  <button
                    key={action.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => executeAction(action)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      index === activeIndex
                        ? 'bg-white/[0.08] text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {action.label}
                      {action.external && <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 flex items-center gap-1.5">
                      {action.hint}
                      {index === activeIndex && <CornerDownLeft className="w-3 h-3" />}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
