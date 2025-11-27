import { useEffect, useState } from "react";
import Visualizer from "./Visualizer.tsx";
import InputSection from "./InputSection.tsx";
import Comparison from "./Comparison.tsx";
import Quiz from "./Quiz.tsx";
import UseCases from "./UseCases.tsx";

export default function Content() {
  const [customArray, setCustomArray] = useState<number[]>([
    50, 25, 75, 10, 30, 60, 80, 5, 15, 27,
  ]);

  useEffect(() => {
    console.log("Custom Array:", customArray);
  }, [customArray]);

  return (
    <div className="bg-linear-to-br from-gray-50 via-emerald-50 to-teal-100">
      <div className="w-full max-w-6xl mx-auto mb-12">
        <hr className="border-t-2 border-gray-300" />
      </div>
      <div className="flex flex-col justify-center items-center w-full">
        {/* Introdução */}
        <section className="w-full max-w-6xl mx-auto p-6 mb-8 fade-in">
          <div className="bg-linear-to-r from-emerald-500 to-teal-600 text-white rounded-xl shadow-2xl p-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
              Conteúdo do Objeto de Aprendizagem - Árvores AVL
            </h1>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-4">
              Árvores AVL são árvores binárias de busca auto-balanceadas,
              nomeadas após seus inventores Adelson-Velsky e Landis. Elas mantêm
              a altura balanceada através de rotações automáticas, garantindo
              que a diferença de altura entre as subárvores esquerda e direita
              de qualquer nó (fator de balanceamento) seja no máximo 1.
            </p>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed">
              <strong>Importante:</strong> As operações de inserção, remoção e
              busca têm complexidade O(log n) garantida, tornando as AVL ideais
              para aplicações que requerem buscas frequentes e altura balanceada
              constante.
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
            melhor as Árvores AVL! 🎉
          </p>
          <p className="text-sm mt-2 opacity-75">
            Continue praticando e explorando outras estruturas de dados
            balanceadas.
          </p>
        </footer>
      </div>
    </div>
  );
}
