export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Gerente de Produto",
      company: "TechCorp",
      avatar: "SJ",
      content:
        "O FlowSync transformou completamente como nossa equipe gerencia projetos. Os insights de IA nos ajudam a priorizar tarefas e vimos um aumento de 40% na produtividade.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "CEO",
      company: "StartupXYZ",
      avatar: "MC",
      content:
        "A melhor ferramenta de gestão de tarefas que já usei. A interface é intuitiva e os recursos de automação nos economizam horas toda semana.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Líder de Design",
      company: "CreativeStudio",
      avatar: "ER",
      content:
        "Adoro como o FlowSync se adapta ao nosso fluxo de trabalho. Os recursos de colaboração em equipe são perfeitos e o app mobile é ideal para gestão em movimento.",
      rating: 5,
    },
    {
      name: "David Kim",
      role: "Diretor de Operações",
      company: "GlobalTech",
      avatar: "DK",
      content:
        "Testamos muitas ferramentas de gestão de projetos, mas o FlowSync se destaca. Os analytics nos ajudam a tomar decisões baseadas em dados e melhorar nossos processos.",
      rating: 5,
    },
    {
      name: "Lisa Wang",
      role: "Gerente de Marketing",
      company: "GrowthCo",
      avatar: "LW",
      content:
        "As sugestões alimentadas por IA são revolucionárias. É como ter um coach pessoal de produtividade que aprende seus padrões e otimiza seu fluxo de trabalho.",
      rating: 5,
    },
    {
      name: "Alex Thompson",
      role: "Desenvolvedor Freelancer",
      company: "Independente",
      avatar: "AT",
      content:
        "Como freelancer, o FlowSync me ajuda a me manter organizado em múltiplos projetos de clientes. Os recursos de rastreamento de tempo e relatórios são inestimáveis.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Amado por Equipes
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              no Mundo Todo
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Veja o que nossos usuários estão dizendo sobre o FlowSync e como ele
            está transformando sua produtividade.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-slate-50 dark:bg-slate-700 p-6 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">2.500+</div>
              <div className="text-blue-100">Usuários Ativos</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Países</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">99.5%</div>
              <div className="text-blue-100">Disponibilidade</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">4.7/5</div>
              <div className="text-blue-100">Avaliação dos Usuários</div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Confiado por equipes de empresas líderes
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-slate-400">TechCorp</div>
            <div className="text-2xl font-bold text-slate-400">StartupXYZ</div>
            <div className="text-2xl font-bold text-slate-400">
              CreativeStudio
            </div>
            <div className="text-2xl font-bold text-slate-400">GlobalTech</div>
            <div className="text-2xl font-bold text-slate-400">GrowthCo</div>
          </div>
        </div>
      </div>
    </section>
  );
}
