import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Copy,
  Check,
  Search,
  Terminal,
  Code2,
  Server,
  Wrench,
  ChevronDown,
  ChevronUp,
  Command,
  CornerDownLeft,
  X,
} from 'lucide-react';

const PROFILE = {
  brand: 'jhonatas.dev',
  name: 'Jhonatas de Araújo',
  email: 'jhonatasdev@proton.me',
  github: 'https://github.com/JhonatassDevv',
  linkedin: 'https://www.linkedin.com/in/jhonatas-de-ara%C3%BAjo-saraiva-5053713a2/',
};

// Edite livremente com os links reais de demo e repositório específico de cada projeto
const PROJECTS = [
  {
    id: '01',
    title: 'Micro-SaaS Financeiro',
    category: 'SaaS · Protótipo',
    status: 'Em evolução',
    summary:
      'Aplicação web para controle financeiro pessoal com categorização de gastos, contas recorrentes e visão consolidada do orçamento mensal.',
    decision:
      'Regras de cálculo e agrupamento isoladas da camada de UI para manter filtros e atualizações instantâneos no navegador.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    repoUrl: 'https://github.com/JhonatassDevv',
    liveUrl: '', // cole a URL da Vercel/Netlify aqui quando publicar
  },
  {
    id: '02',
    title: 'Catálogo de Concessionária',
    category: 'Web App · Multi-página',
    status: 'Concluído',
    summary:
      'Catálogo responsivo para estoque de motocicletas com navegação por modelos, localização via Google Maps e contato direto no WhatsApp.',
    decision:
      'Links do WhatsApp montados dinamicamente com os dados do veículo selecionado para reduzir atrito até o atendimento.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Google Maps'],
    repoUrl: 'https://github.com/JhonatassDevv',
    liveUrl: '',
  },
  {
    id: '03',
    title: 'JhonatarProductFilms',
    category: 'Frontend · Streaming UI',
    status: 'Online',
    summary:
      'Interface inspirada em plataformas de streaming com trilhos horizontais, seleção de episódios e visualização em modal.',
    decision:
      'Componentes reutilizáveis de card e navegação pensados para manter fluidez e leitura limpa tanto em desktop quanto em mobile.',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Vercel'],
    repoUrl: 'https://github.com/JhonatassDevv',
    liveUrl: '',
  },
];

const SKILL_GROUPS = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'HTML / CSS'],
  },
  {
    title: 'Backend & Automação',
    icon: Server,
    items: ['Node.js', 'Python', 'n8n', 'APIs REST', 'Integrações IA'],
  },
  {
    title: 'Infra & Fluxo',
    icon: Wrench,
    items: ['Git / GitHub', 'Vercel', 'Netlify', 'VS Code', 'Linux / CLI'],
  },
];

const TIMELINE = [
  {
    period: '2025 — Atual',
    role: 'Análise e Desenvolvimento de Sistemas',
    place: 'Uniube · Bolsista integral',
    note: 'Formação superior com foco em engenharia de software, lógica e arquitetura web.',
    tag: 'Em andamento',
  },
  {
    period: '2025 — Atual',
    role: 'Projetos Independentes & Full Stack',
    place: 'React, TypeScript, Node.js & Python',
    note: 'Construção de aplicações web, interfaces responsivas e fluxos de automação com IA.',
    tag: 'Aberto a vagas',
  },
  {
    period: 'Base',
    role: 'Fundamentos de Programação',
    place: 'Ampli Educacional',
    note: 'Primeiro contato estruturado com código, algoritmos e desenvolvimento web aos 17 anos.',
    tag: 'Concluído',
  },
];

function App() {
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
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

  // Atalho global Ctrl+K / Cmd+K e Esc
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
            {/* Avatar + Status */}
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
              {PROFILE.name} · Full Stack &amp; AI Solutions
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.08] max-w-3xl mb-6">
              A IA pode gerar o código.
              <span className="text-zinc-500"> Eu decido o que vale a pena construir.</span>
            </h1>

            <p className="text-base md:text-lg text-zinc-400 max-w-2xl leading-relaxed mb-10">
              Desenvolvo aplicações web rápidas, interfaces diretas e automações em{' '}
              <span className="text-zinc-200 font-medium">React, TypeScript, Node.js</span> e{' '}
              <span className="text-zinc-200 font-medium">Python</span> — do protótipo ao deploy.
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

        {/* 2. PROJETOS (ESTUDOS DE CASO) */}
        <section id="projetos" className="py-20 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-2">
                01 / Projetos
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Projetos selecionados
              </h2>
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              Ver todos no GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between p-6 rounded-2xl border border-white/[0.08] bg-zinc-900/40 hover:bg-zinc-900/70 hover:border-white/20 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5 font-mono text-xs">
                    <span className="text-zinc-500">{project.id}</span>
                    <span className="px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.03] text-zinc-300">
                      {project.status}
                    </span>
                  </div>

                  <p className="font-mono text-[11px] text-zinc-500 mb-1.5">
                    {project.category}
                  </p>
                  <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                    {project.summary}
                  </p>

                  <div className="p-3 rounded-lg bg-black/40 border border-white/[0.06] mb-5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                      Decisão técnica
                    </p>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {project.decision}
                    </p>
                  </div>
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
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                      >
                        Demo
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-zinc-600">Demo local</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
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
                  className="p-6 rounded-2xl border border-white/[0.08] bg-zinc-900/30"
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
              <p className="text-zinc-300 leading-relaxed text-base md:text-lg">
                Desenvolvedor focado em transformar problemas reais em interfaces rápidas,
                código legível e automações úteis — usando IA como alavanca de velocidade,
                nunca como muleta para pular arquitetura.
              </p>

              {isAboutExpanded && (
                <p className="text-zinc-400 leading-relaxed text-sm md:text-base pt-2">
                  Comecei a estudar fundamentos de programação aos 17 anos na Ampli Educacional.
                  Em 2025 conquistei bolsa integral para Análise e Desenvolvimento de Sistemas
                  na Uniube. Hoje concentro meu foco em desenvolvimento web full stack, automações
                  com Python/n8n e produtos enxutos com boa experiência de uso.
                </p>
              )}

              <button
                type="button"
                onClick={() => setIsAboutExpanded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-sm font-mono text-zinc-400 hover:text-zinc-100 transition-colors pt-1"
              >
                {isAboutExpanded ? (
                  <>
                    Menos detalhes <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Ler contexto completo <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* 5. TRAJETÓRIA */}
        <section id="trajetoria" className="py-20 border-t border-white/[0.08]">
          <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-2">
            04 / Trajetória
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-10">
            Formação &amp; foco atual
          </h2>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {TIMELINE.map((entry) => (
              <div
                key={entry.role}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
              >
                <div className="md:col-span-3 font-mono text-xs text-zinc-500 pt-1">
                  {entry.period}
                </div>
                <div className="md:col-span-6">
                  <h3 className="text-base font-medium text-white">{entry.role}</h3>
                  <p className="text-sm text-zinc-400 mt-0.5">{entry.place}</p>
                  <p className="text-sm text-zinc-500 mt-2 leading-relaxed">{entry.note}</p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono border border-white/10 bg-white/[0.03] text-zinc-300">
                    {entry.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 6. FOOTER */}
      <footer className="relative z-10 border-t border-white/[0.08] mt-10">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <p className="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-3">
            05 / Contato
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4 max-w-xl">
            Bora tirar uma ideia do papel?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-lg text-sm sm:text-base">
            Aberto a oportunidades na área de tecnologia, projetos freelance e parcerias técnicas.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-16">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 font-mono text-sm font-medium hover:bg-white transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700" />
                  Copiado para a área de transferência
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

          <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-zinc-500">
            <span>© 2026 JhonatasDEV</span>
            <span>Pressione Ctrl+K para navegar rápido</span>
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
