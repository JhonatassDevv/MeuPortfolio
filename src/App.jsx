import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Instagram, Mail, ChevronDown, ChevronUp, Code2, Layout, Database, Sparkles, ArrowRight } from 'lucide-react';

function App() {
  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });

  // Estado para alternar automaticamente o status ON/OFF dos projetos
  const [projects, setProjects] = useState([
    { id: 1, status: "OFF" },
    { id: 2, status: "ON" },
    { id: 3, status: "OFF" },
    { id: 4, status: "ON" },
    { id: 5, status: "OFF" },
    { id: 6, status: "ON" },
  ]);

  useEffect(() => {
    // Efeito para o cursor personalizado
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Efeito para alternar automaticamente o ON/OFF a cada 3 segundos
    const interval = setInterval(() => {
      setProjects(prevProjects =>
        prevProjects.map(project => ({
          ...project,
          status: project.status === "ON" ? "OFF" : "ON"
        }))
      );
    }, 3000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  // Lista de skills duplicada para garantir a rolagem contínua sem espaços em branco
  const baseSkills = [
    { name: "HTML", icon: Code2 },
    { name: "CSS", icon: Layout },
    { name: "JavaScript", icon: Code2 },
    { name: "TypeScript", icon: Code2 },
    { name: "React / Next.js", icon: Layout },
    { name: "Node.js & Backend", icon: Database },
    { name: "Python", icon: Code2 },
    { name: "Inteligência Artificial", icon: Sparkles },
  ];
  const skillsList = [...baseSkills, ...baseSkills];

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-gray-900 font-sans selection:bg-gray-200 relative overflow-x-hidden">
      
      {/* CURSOR PERSONALIZADO */}
      <div 
        className="fixed w-4 h-4 bg-black/80 rounded-full pointer-events-none z-50 transition-transform duration-75 ease-out hidden md:block -translate-x-1/2 -translate-y-1/2 shadow-sm"
        style={{ left: `${mousePosition.x}px`, top: `${mousePosition.y}px` }}
      />

      {/* HEADER / NAVBAR MINIMALISTA */}
      <header className="fixed top-0 left-0 right-0 bg-[#f4f5f7]/80 backdrop-blur-md z-40 border-b border-gray-200/60">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-bold text-lg tracking-tight">
            Jhonatas<span className="text-gray-400">.dev</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#sobre" className="hover:text-black transition-colors">Sobre</a>
            <a href="#skills" className="hover:text-black transition-colors">Habilidades</a>
            <a href="#projetos" className="hover:text-black transition-colors">Projetos</a>
            <a href="#trajetoria" className="hover:text-black transition-colors">Trajetória</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://www.linkedin.com/in/jhonatas-de-ara%C3%BAjo-saraiva-5053713a2/" target="_blank" rel="noreferrer" className="p-2 text-gray-600 hover:text-black transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/jhonaraujoss/" target="_blank" rel="noreferrer" className="p-2 text-gray-600 hover:text-black transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="mailto:jhonatasdev@proton.me" className="p-2 text-gray-600 hover:text-black transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4 pt-32 pb-16">
        <div className="w-28 h-28 rounded-full overflow-hidden mb-8 shadow-md border-2 border-white bg-gray-200 flex items-center justify-center relative">
          <img 
            src="/foto.jpg" 
            alt="Jhonatas de Araújo" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold text-xl -z-10">
            JS
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 mb-3">
          Jhonatas de Araújo.
        </h1>
        
        <div className="flex items-center justify-center gap-3 text-3xl md:text-5xl font-bold text-gray-800 mb-6 tracking-tight flex-wrap">
          <span>Dev</span>
          <span className="inline-flex items-center justify-center bg-black text-white p-2.5 rounded-2xl shadow-sm">
            <Sparkles className="w-6 h-6" />
          </span>
          <span>& AI Solutions</span>
        </div>

        <p className="text-base md:text-lg text-gray-500 max-w-xl mb-10 leading-relaxed font-normal">
          A IA pode gerar o código. Eu decido o que vale a pena construir.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a href="#projetos" className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white text-gray-900 font-medium hover:bg-gray-100 transition-all border border-gray-200 shadow-xs flex items-center justify-center gap-2">
            Ver projetos <ArrowRight className="w-4 h-4" />
          </a>
          <a href="mailto:jhonatasdev@proton.me?subject=Contato%20via%20Portfólio" className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition-all flex items-center justify-center gap-2 shadow-sm">
            <Mail className="w-4 h-4" /> Contato
          </a>
        </div>
      </section>

      {/* BARRA DE ROLAGEM AUTOMÁTICA (SKILLS) CONTÍNUA */}
      <div id="skills" className="py-12 bg-white border-y border-gray-200/60 overflow-hidden relative shadow-xs">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex items-center animate-infinite-scroll gap-6 px-3">
            {skillsList.map((skill, index) => {
              const IconComp = skill.icon;
              return (
                <div key={index} className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#f4f5f7] border border-gray-200/80 shadow-xs text-gray-700 font-medium text-sm flex-shrink-0">
                  <IconComp className="w-4 h-4 text-black" />
                  <span>{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. SOBRE MIM */}
      <section id="sobre" className="py-24 px-6 max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-6 tracking-tight">Sobre</h2>
        
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          Sou desenvolvedor Full Stack e apaixonado por criar soluções digitais que unem performance, design limpo e inteligência artificial.
        </p>
        
        {isAboutExpanded && (
          <div className="text-lg text-gray-600 leading-relaxed space-y-4 mb-6 text-left bg-white p-8 rounded-2xl border border-gray-200/80 shadow-xs">
            <p>
              Minha jornada na Tecnologia começou aos 17 anos, quando comecei a explorar os fundamentos da programação na Ampli Educacional. Movido pela busca contínua por excelência, em 2025 conquistei uma bolsa integral na Uniube, uma instituição de renome. Atualmente, concentro meus esforços no desenvolvimento de software, unindo conhecimento técnico, criatividade e pensamento lógico para transformar ideias em soluções digitais. Minha busca é constante: aprender, construir, aprimorar e evoluir a cada projeto.
            </p>
          </div>
        )}
        
        <button 
          onClick={() => setIsAboutExpanded(!isAboutExpanded)}
          className="inline-flex items-center justify-center mx-auto text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors mt-2"
        >
          {isAboutExpanded ? (
            <>Ver menos <ChevronUp className="w-4 h-4 ml-1" /></>
          ) : (
            <>Ver mais <ChevronDown className="w-4 h-4 ml-1" /></>
          )}
        </button>
      </section>

      {/* 3. PROJETOS EM DESTAQUE */}
      <section id="projetos" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Projetos</h2>
            <p className="text-gray-500">Trabalhos recentes e aplicações em desenvolvimento.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group bg-white rounded-3xl p-8 border border-gray-200/85 hover:border-gray-300 transition-all flex flex-col justify-between h-[280px] shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider uppercase bg-[#f4f5f7] px-3 py-1 rounded-full border border-gray-200 text-gray-600">
                  Projeto em Construção
                </span>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full transition-colors duration-300 ${project.status === 'ON' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {project.status}
                </span>
              </div>
              
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#f4f5f7] border border-gray-200 flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-colors">
                  <Code2 className="w-5 h-5 text-gray-700 group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold mb-1">Projeto em Construção</h3>
                <p className="text-gray-500 text-sm">Em breve no ar com código otimizado e alta performance.</p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-medium text-gray-400">
                <span>Stack Moderna</span>
                <span className="group-hover:translate-x-1 transition-transform text-gray-900">Em breve &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TRAJETÓRIA */}
      <section id="trajetoria" className="py-24 px-6 max-w-3xl mx-auto border-t border-gray-200/60">
        <h2 className="text-2xl font-bold mb-12 tracking-tight text-center">Trajetória</h2>
        
        <div className="space-y-6">
          <div className="p-6 bg-white rounded-2xl border border-gray-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-gray-900">Análise e Desenvolvimento de Sistemas</h3>
              <p className="text-sm text-gray-500">Uniube</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#f4f5f7] border border-gray-200 text-xs font-medium rounded-full text-gray-600">Em andamento</span>
              <span className="text-sm text-gray-400 font-medium">2026</span>
            </div>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-gray-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-gray-900">Desenvolvedor Front-end & Full Stack</h3>
              <p className="text-sm text-gray-500">Projetos Independentes & Estudos</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#f4f5f7] border border-gray-200 text-xs font-medium rounded-full text-gray-600">Buscando Oportunidades</span>
              <span className="text-sm text-gray-400 font-medium">Atual</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTATO E FOOTER */}
      <footer className="py-24 bg-white border-t border-gray-200/60 text-center px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Vamos construir algo incrível?</h2>
          <p className="text-gray-500 mb-8">Estou sempre aberto a novos projetos, parcerias e oportunidades na área de TI.</p>
          
          <a href="mailto:jhonatasdev@proton.me" className="inline-block text-lg md:text-xl font-semibold text-black hover:underline mb-12">
            jhonatasdev@proton.me
          </a>
          
          <div className="flex items-center justify-center gap-6 mb-16">
            <a href="https://www.linkedin.com/in/jhonatas-de-ara%C3%BAjo-saraiva-5053713a2/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-[#f4f5f7] border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all shadow-xs">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://www.instagram.com/jhonaraujoss/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-[#f4f5f7] border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all shadow-xs">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="mailto:jhonatasdev@proton.me" className="w-12 h-12 rounded-full bg-[#f4f5f7] border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-all shadow-xs">
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <p className="text-xs text-gray-400">
            © 2026 JhonatasDEV all rights reserved
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;