import { useState } from "react";
import Visualizer from "./Visualizer";
import InputSection from "./InputSection";
import Comparison from "./Comparison";
import Quiz from "./Quiz";
import UseCases from "./UseCases";

export default function Content() {
  const [hashTable, setHashTable] = useState<(string | null)[]>(
    Array(7).fill(null)
  );
  const [tableSize, setTableSize] = useState<number>(7);
  const [rehashHistory, setRehashHistory] = useState<number[]>([7]);

  const handleRehash = (newSize: number) => {
    setTableSize(newSize);
    setRehashHistory([...rehashHistory, newSize]);
  };

  return (
    <div className="bg-linear-to-br from-gray-50 via-indigo-50 to-purple-100">
      <div className="w-full max-w-6xl mx-auto mb-12">
        <hr className="border-t-2 border-gray-300" />
      </div>
      <div className="flex flex-col justify-center items-center w-full">
        {/* Introdução */}
        <section className="w-full max-w-6xl mx-auto p-6 mb-8 fade-in">
          <div className="bg-linear-to-r from-indigo-500 to-purple-500 text-white rounded-xl shadow-2xl p-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
              Conteúdo do Objeto de Aprendizagem - Hash Dinâmico (Rehashing)
            </h1>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-4">
              Hash dinâmico é uma técnica que permite que a tabela hash{" "}
              <strong>cresça automaticamente</strong> quando o fator de carga
              ultrapassa um limite. O processo de <strong>rehashing</strong>{" "}
              reorganiza todos os elementos em uma nova tabela maior, mantendo a
              eficiência O(1) das operações.
            </p>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed">
              <strong>Como funciona:</strong> Quando α {">"} 0.75, uma nova
              tabela com tamanho 2× (ou próximo primo maior) é criada. Todos os
              elementos são reinseridos usando a nova função hash. Isso garante
              que a tabela nunca fique muito cheia, mantendo performance
              constante mesmo com crescimento de dados.
            </p>
          </div>
        </section>

        {/* Seção de Input Personalizado */}
        <section className="w-full mb-12">
          <InputSection
            onHashTableChange={setHashTable}
            tableSize={tableSize}
            onRehash={handleRehash}
            rehashHistory={rehashHistory}
          />
        </section>

        {/* Visualizador Interativo */}
        <section className="w-full mb-12">
          <Visualizer
            hashTable={hashTable}
            tableSize={tableSize}
            rehashHistory={rehashHistory}
          />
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
            melhor as Tabelas Hash Dinâmicas e Rehashing! 🎉
          </p>
          <p className="text-sm mt-2 opacity-75">
            Continue praticando e explorando outras estruturas de dados.
          </p>
        </footer>
      </div>
    </div>
  );
}
