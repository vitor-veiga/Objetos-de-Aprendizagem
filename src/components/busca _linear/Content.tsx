import { useEffect, useState } from "react";
import Visualizer from "./Visualizer";
import InputSection from "./InputSection";
import Comparison from "./Comparison";
import Quiz from "./Quiz";
import UseCases from "./UseCases";

export default function Content() {
  const [customArray, setCustomArray] = useState<number[]>([
    12, 5, 23, 8, 15, 42, 7, 31, 19, 3,
  ]);
  const [customTarget, setCustomTarget] = useState<number>(15);

  useEffect(() => {
    console.log("Custom Array:", customArray);
  }, [customArray]);

  useEffect(() => {
    console.log("Custom Target:", customTarget);
  }, [customTarget]);

  return (
    <div
      className="
    bg-linear-to-br from-gray-50 via-purple-50 to-indigo-100"
    >
      <div className="w-full max-w-6xl mx-auto mb-12">
        <hr className="border-t-2 border-gray-300" />
      </div>
      <div className="flex flex-col justify-center items-center w-full">
        {/* Introdução */}
        <section className="w-full max-w-6xl mx-auto p-6 mb-8 fade-in">
          <div className="bg-linear-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-2xl p-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
              Conteúdo do Objeto de Aprendizagem - Busca Linear
            </h1>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed">
              A busca linear é um algoritmo simples que encontra um valor em uma
              lista percorrendo os elementos um a um, do início até o fim. Ele
              compara cada elemento da lista com o valor desejado até que uma
              correspondência seja encontrada ou até que o final da lista seja
              alcançado. Essa simplicidade a torna fácil de implementar, mas
              pode ser ineficiente em listas muito grandes, especialmente se o
              valor estiver no final.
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

        {/* Comparação com Busca Binária */}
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
            melhor a Busca Linear! 🎉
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
