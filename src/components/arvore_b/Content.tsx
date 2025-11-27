import { useEffect, useState } from "react";
import Visualizer from "./Visualizer.tsx";
import InputSection from "./InputSection.tsx";
import Comparison from "./Comparison.tsx";
import Quiz from "./Quiz.tsx";
import UseCases from "./UseCases.tsx";

export default function Content() {
  const [customArray, setCustomArray] = useState<number[]>([
    10, 20, 30, 40, 50, 60, 70, 80, 90, 100,
  ]);

  useEffect(() => {
    console.log("Custom Array:", customArray);
  }, [customArray]);

  return (
    <div className="bg-linear-to-br from-gray-50 via-indigo-50 to-purple-100">
      <div className="w-full max-w-6xl mx-auto mb-12">
        <hr className="border-t-2 border-gray-300" />
      </div>
      <div className="flex flex-col justify-center items-center w-full">
        {/* Introdução */}
        <section className="w-full max-w-6xl mx-auto p-6 mb-8 fade-in">
          <div className="bg-linear-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-2xl p-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
              Conteúdo do Objeto de Aprendizagem - Árvores B e B+
            </h1>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-4">
              Árvores B são estruturas de dados balanceadas projetadas para
              sistemas que leem e escrevem grandes blocos de dados, como bancos
              de dados e sistemas de arquivos. Diferente das árvores binárias,
              cada nó pode ter múltiplas chaves e múltiplos filhos, minimizando
              a altura da árvore e reduzindo acessos ao disco.
            </p>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-4">
              <strong>Árvore B:</strong> Armazena dados em todos os nós
              (internos e folhas). Ideal para casos onde precisamos acessar
              dados em qualquer nível da árvore.
            </p>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed">
              <strong>Árvore B+:</strong> Armazena dados apenas nas folhas,
              mantendo cópias das chaves nos nós internos para navegação. As
              folhas são conectadas em lista encadeada, facilitando varreduras
              sequenciais. Usado em bancos de dados como MySQL InnoDB e
              PostgreSQL.
            </p>
          </div>
        </section>

        {/* Seção de Input Personalizado */}
        <section className="w-full mb-12">
          <InputSection onArrayChange={setCustomArray} />
        </section>

        {/* Visualizador Interativo */}
        <section className="w-full mb-12">
          <Visualizer customArray={customArray} />
        </section>

        {/* Divisor */}
        <div className="w-full max-w-6xl mx-auto mb-12">
          <hr className="border-t-2 border-gray-300" />
        </div>

        {/* Comparação com outras estruturas */}
        <section className="w-full mb-12">
          <Comparison />
        </section>

        {/* Divisor */}
        <div className="w-full max-w-6xl mx-auto mb-12">
          <hr className="border-t-2 border-gray-300" />
        </div>

        {/* Casos de Uso */}
        <section className="w-full mb-12">
          <UseCases />
        </section>

        {/* Divisor */}
        <div className="w-full max-w-6xl mx-auto mb-12">
          <hr className="border-t-2 border-gray-300" />
        </div>

        {/* Quiz Interativo */}
        <section className="w-full mb-12">
          <Quiz />
        </section>

        {/* Footer */}
        <footer className="w-full max-w-6xl mx-auto p-6 text-center text-gray-600 mt-12 mb-8">
          <p className="text-lg">
            Espero que este objeto de aprendizagem tenha ajudado você a entender
            melhor as Árvores B e B+! 🎉
          </p>
          <p className="text-sm mt-2 opacity-75">
            Continue praticando e explorando outras estruturas de dados para
            armazenamento em disco.
          </p>
        </footer>
      </div>
    </div>
  );
}
