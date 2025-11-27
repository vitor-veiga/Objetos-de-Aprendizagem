import { useEffect, useState } from "react";
import Visualizer from "./Visualizer.tsx";
import InputSection from "./InputSection.tsx";
import Comparison from "./Comparison.tsx";
import Quiz from "./Quiz.tsx";
import UseCases from "./UseCases.tsx";

export default function Content() {
  const [customArray, setCustomArray] = useState<number[]>([
    3, 6, 7, 9, 12, 17, 19, 21, 25, 26,
  ]);

  useEffect(() => {
    console.log("Custom Array:", customArray);
  }, [customArray]);

  return (
    <div className="bg-linear-to-br from-gray-50 via-amber-50 to-yellow-100">
      <div className="w-full max-w-6xl mx-auto mb-12">
        <hr className="border-t-2 border-gray-300" />
      </div>
      <div className="flex flex-col justify-center items-center w-full">
        {/* Introdução */}
        <section className="w-full max-w-6xl mx-auto p-6 mb-8 fade-in">
          <div className="bg-linear-to-r from-amber-500 to-yellow-600 text-white rounded-xl shadow-2xl p-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
              Conteúdo do Objeto de Aprendizagem - Skip Lists
            </h1>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-4">
              Skip Lists são estruturas de dados probabilísticas que permitem
              busca, inserção e remoção em O(log n) esperado. Funcionam como
              listas encadeadas em múltiplos níveis, onde níveis superiores
              "pulam" (skip) vários elementos, permitindo navegação rápida. São
              uma alternativa mais simples de implementar que árvores
              balanceadas.
            </p>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed">
              <strong>Importante:</strong> A altura de cada nó é determinada
              aleatoriamente durante a inserção, com probabilidade p (geralmente
              0.5) de ter cada nível adicional. Isso garante balanceamento
              probabilístico sem necessidade de rotações complexas.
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
            melhor as Skip Lists! 🎉
          </p>
          <p className="text-sm mt-2 opacity-75">
            Continue praticando e explorando estruturas de dados
            probabilísticas!
          </p>
        </footer>
      </div>
    </div>
  );
}
