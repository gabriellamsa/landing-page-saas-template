export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 via-transparent to-purple-100/20 dark:from-blue-900/20 dark:to-purple-900/20"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></span>
            Gestão de Tarefas com IA
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Otimize Seu
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              Fluxo de Trabalho
            </span>
            <br />
            com IA
          </h1>

          {/* Subheading */}
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Aumente sua produtividade e alcance seus objetivos mais rapidamente
            com nossa plataforma inteligente de gestão de tarefas. Deixe a IA
            ajudá-lo a priorizar, organizar e concluir seu trabalho mais
            importante.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Teste Grátis
            </button>
            <button className="flex items-center text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-6 py-4 text-lg font-semibold transition-colors">
              <svg
                className="w-6 h-6 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clipRule="evenodd"
                />
              </svg>
              Ver Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                2.5K+
              </div>
              <div className="text-slate-600 dark:text-slate-400">
                Usuários Ativos
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                35%
              </div>
              <div className="text-slate-600 dark:text-slate-400">
                Aumento de Produtividade
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                99.5%
              </div>
              <div className="text-slate-600 dark:text-slate-400">
                Disponibilidade
              </div>
            </div>
          </div>
        </div>

        {/* Hero Image/Dashboard Preview */}
        <div className="mt-16 relative">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 mx-auto max-w-4xl">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">
                  Visão Geral do Dashboard
                </h3>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                  <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                  <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/20 rounded-lg p-4">
                  <div className="text-2xl font-bold">12</div>
                  <div className="text-sm opacity-90">Tarefas Hoje</div>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <div className="text-2xl font-bold">8</div>
                  <div className="text-sm opacity-90">Concluídas</div>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <div className="text-2xl font-bold">4</div>
                  <div className="text-sm opacity-90">Em Andamento</div>
                </div>
              </div>
            </div>

            {/* Mock Task List */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <div className="w-4 h-4 border-2 border-green-500 rounded-full flex items-center justify-center mr-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-slate-700 dark:text-slate-300">
                  Revisar relatórios trimestrais
                </span>
              </div>
              <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <div className="w-4 h-4 border-2 border-blue-500 rounded-full mr-3"></div>
                <span className="text-slate-700 dark:text-slate-300">
                  Preparar apresentação para reunião com cliente
                </span>
              </div>
              <div className="flex items-center p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <div className="w-4 h-4 border-2 border-blue-500 rounded-full mr-3"></div>
                <span className="text-slate-700 dark:text-slate-300">
                  Atualizar documentação do projeto
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
