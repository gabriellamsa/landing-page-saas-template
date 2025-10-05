import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              Sobre o
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {" "}
                FlowSync
              </span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Revolucionando a produtividade com inteligência artificial desde
              2023
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                Nossa Missão
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                Acreditamos que a tecnologia deve simplificar, não complicar.
                Por isso, desenvolvemos o FlowSync para ser a ferramenta mais
                intuitiva e poderosa de gestão de tarefas do mercado.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Nossa missão é ajudar equipes e indivíduos a alcançarem seu
                máximo potencial através de uma gestão inteligente e eficiente
                de suas tarefas e projetos.
              </p>
            </div>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">2.5K+</div>
                  <div className="text-blue-100">Usuários Ativos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">15+</div>
                  <div className="text-blue-100">Países</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">35%</div>
                  <div className="text-blue-100">Aumento de Produtividade</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">99.5%</div>
                  <div className="text-blue-100">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Nossa Equipe
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Conheça as pessoas por trás do FlowSync
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                AC
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Ana Costa
              </h3>
              <p className="text-blue-600 dark:text-blue-400 mb-2">
                CEO & Fundadora
              </p>
              <p className="text-slate-600 dark:text-slate-300">
                Ex-Google, especialista em IA e produtividade. Liderou equipes
                de produto por 8 anos.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                RS
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Rafael Silva
              </h3>
              <p className="text-blue-600 dark:text-blue-400 mb-2">CTO</p>
              <p className="text-slate-600 dark:text-slate-300">
                Engenheiro de software com 10+ anos de experiência. Especialista
                em arquitetura de sistemas escaláveis.
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                ML
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Maria Lima
              </h3>
              <p className="text-blue-600 dark:text-blue-400 mb-2">
                Head de Design
              </p>
              <p className="text-slate-600 dark:text-slate-300">
                Designer UX/UI premiada. Criou interfaces para mais de 50
                produtos digitais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Nossos Valores
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Os princípios que guiam tudo que fazemos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4 mx-auto">
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Simplicidade
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Acreditamos que a melhor tecnologia é invisível
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4 mx-auto">
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Inovação
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Sempre buscamos novas formas de resolver problemas
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4 mx-auto">
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Colaboração
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Trabalhamos juntos para alcançar resultados extraordinários
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4 mx-auto">
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Qualidade
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Comprometidos com a excelência em tudo que fazemos
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
