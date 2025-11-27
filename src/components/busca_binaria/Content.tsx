import { useEffect, useState } from "react";
import Visualizer from "./Visualizer.tsx";
import InputSection from "./InputSection.tsx";
import Comparison from "./Comparison.tsx";
import Quiz from "./Quiz.tsx";
import UseCases from "./UseCases.tsx";

export default function Content() {
  const [customArray, setCustomArray] = useState<number[]>([
    3, 7, 12, 15, 19, 23, 31, 42, 55, 68,
  ]);
  const [customTarget, setCustomTarget] = useState<number>(23);

  useEffect(() => {
    console.log("Custom Array:", customArray);
  }, [customArray]);

  useEffect(() => {
    console.log("Custom Target:", customTarget);
  }, [customTarget]);

  return (
    <div className="bg-linear-to-br from-gray-50 via-blue-50 to-indigo-100">
      <div className="w-full max-w-6xl mx-auto mb-12">
        <hr className="border-t-2 border-gray-300" />
      </div>
      <div className="flex flex-col justify-center items-center w-full">
        {/* Introdução */}
        <section className="w-full max-w-6xl mx-auto p-6 mb-8 fade-in">
          <div className="bg-linear-to-r from-blue-500 to-cyan-600 text-white rounded-xl shadow-2xl p-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
              Conteúdo do Objeto de Aprendizagem - Busca Binária
            </h1>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-4">
              A busca binária é um algoritmo eficiente de busca que funciona em
              listas ordenadas. Ele divide repetidamente a lista ao meio,
              comparando o elemento central com o valor desejado. Se o valor for
              menor, a busca continua na metade esquerda; se for maior, na
              metade direita. Este processo se repete até encontrar o elemento
              ou determinar que ele não existe na lista.
            </p>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed">
              <strong>Importante:</strong> A busca binária requer que o array
              esteja ordenado. Sua complexidade é O(log n), tornando-a muito
              mais eficiente que a busca linear para grandes conjuntos de dados.
            </p>
          </div>
        </section>

        {/* Seção de Input Personalizado */}
        <section className="w-full mb-12">
          <InputSection
            onArrayChange={setCustomArray}
            onTargetChange={setCustomTarget}
          />
        </section>

        {/* Visualizador Interativo */}
        <section className="w-full mb-12">
          <Visualizer customArray={customArray} customTarget={customTarget} />
        </section>

        {/* Divisor */}
        <div className="w-full max-w-6xl mx-auto mb-12">
          <hr className="border-t-2 border-gray-300" />
        </div>

        {/* Comparação com Busca Linear */}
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
            melhor a Busca Binária! 🎉
          </p>
          <p className="text-sm mt-2 opacity-75">
            Continue praticando e explorando outros algoritmos de busca e
            ordenação.
          </p>
        </footer>
      </div>
    </div>
  );
}
