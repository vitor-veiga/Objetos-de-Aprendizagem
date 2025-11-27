import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { BookOpen, Code2, Sparkles, ArrowRight } from "lucide-react";
import Footer from "../../common/Footer";
import topics from "./topics";

export default function InitialContainer() {
  useEffect(() => {
    document.title = "Objetos de Aprendizagem - Estrutura de Dados";
  });

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-cyan-50 to-indigo-100">
      {/* Hero Section */}
      <section className="container mx-auto px-6 pt-20 pb-16">
        <div className="text-center fade-in">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-gray-700">
              Objetos de Aprendizagem Interativos
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Estruturas de Dados
            <span className="block bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mt-2">
              de Forma Interativa
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Explore conceitos fundamentais de programação através de
            visualizações interativas, exemplos práticos e exercícios
            desafiadores.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate("/busca_linear")}
              className="inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all! duration-200"
            >
              Começar Agora
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href="#topics"
              className="inline-flex items-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all! duration-200"
            >
              <BookOpen className="w-5 h-5" />
              Ver Tópicos
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow! duration-300">
            <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Visualização Interativa
            </h3>
            <p className="text-gray-600">
              Veja os algoritmos em ação com animações passo a passo que
              facilitam o entendimento.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Conteúdo Didático
            </h3>
            <p className="text-gray-600">
              Explicações claras e exemplos práticos para solidificar seu
              conhecimento.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-linear-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Exercícios Práticos
            </h3>
            <p className="text-gray-600">
              Teste seus conhecimentos com quizzes e desafios interativos.
            </p>
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section id="topics" className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Tópicos Disponíveis
          </h2>
          <p className="text-lg text-gray-600">
            Escolha um tópico para começar sua jornada de aprendizado
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <div
                key={topic.id}
                onClick={() => navigate(topic.path)}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all! duration-300 cursor-pointer overflow-hidden hover:scale-105"
              >
                <div className={`h-2 bg-linear-to-r ${topic.color}`} />
                <div className="p-8">
                  <div
                    className={`w-16 h-16 bg-linear-to-br ${topic.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform! duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {topic.title}
                  </h3>

                  <p className="text-gray-600 mb-6">{topic.description}</p>

                  <div className="flex items-center text-blue-600 font-semibold group-hover:gap-3 gap-2 transition-all">
                    Explorar
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform! duration-300" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pronto para Começar?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Mergulhe no mundo das estruturas de dados e algoritmos de forma
            visual e interativa.
          </p>
          <button
            onClick={() => navigate("/busca_linear")}
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all! duration-200"
          >
            Iniciar Aprendizado
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
      <Footer />
    </div>
  );
}
