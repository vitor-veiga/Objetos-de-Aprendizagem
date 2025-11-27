import { useEffect, useState } from "react";
import Visualizer from "./Visualizer";
import InputSection from "./InputSection";
import Comparison from "./Comparison";
import Quiz from "./Quiz";
import UseCases from "./UseCases";

export default function Content() {
  const [hashTable, setHashTable] = useState<Map<number, string[]>>(new Map());
  const [tableSize] = useState<number>(7);

  useEffect(() => {
    console.log("Hash Table:", hashTable);
  }, [hashTable]);

  return (
    <div className="bg-linear-to-br from-gray-50 via-green-50 to-emerald-100">
      <div className="w-full max-w-6xl mx-auto mb-12">
        <hr className="border-t-2 border-gray-300" />
      </div>
      <div className="flex flex-col justify-center items-center w-full">
        {/* Introdução */}
        <section className="w-full max-w-6xl mx-auto p-6 mb-8 fade-in">
          <div className="bg-linear-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-2xl p-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
              Conteúdo do Objeto de Aprendizagem - Hash Encadeado
            </h1>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-4">
              Uma tabela hash com encadeamento é uma estrutura de dados que
              utiliza uma função hash para mapear chaves a índices de um array.
              Quando ocorrem colisões (duas chaves mapeadas para o mesmo
              índice), o encadeamento resolve isso criando uma lista encadeada
              em cada posição do array.
            </p>
          </div>
        </section>

        {/* Seção de Input Personalizado */}
        <section className="w-full mb-12">
          <InputSection
            onHashTableChange={setHashTable}
            tableSize={tableSize}
          />
        </section>

        {/* Visualizador Interativo */}
        <section className="w-full mb-12">
          <Visualizer hashTable={hashTable} tableSize={tableSize} />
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
            melhor as Tabelas Hash com Encadeamento! 🎉
          </p>
          <p className="text-sm mt-2 opacity-75">
            Continue praticando e explorando outras estruturas de dados.
          </p>
        </footer>
      </div>
    </div>
  );
}
