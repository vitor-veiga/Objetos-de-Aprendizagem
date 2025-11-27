import { useState } from "react";
import Visualizer from "./Visualizer";
import InputSection from "./InputSection";
import Comparison from "./Comparison";
import Quiz from "./Quiz";
import UseCases from "./UseCases";

export default function Content() {
  const [hashTable, setHashTable] = useState<(string | null)[]>(
    Array(11).fill(null)
  );
  const [tableSize] = useState<number>(11);

  return (
    <div className="bg-linear-to-br from-gray-50 via-orange-50 to-amber-100">
      <div className="w-full max-w-6xl mx-auto mb-12">
        <hr className="border-t-2 border-gray-300" />
      </div>
      <div className="flex flex-col justify-center items-center w-full">
        {/* Introdução */}
        <section className="w-full max-w-6xl mx-auto p-6 mb-8 fade-in">
          <div className="bg-linear-to-r from-orange-500 to-amber-500 text-white rounded-xl shadow-2xl p-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center">
              Conteúdo do Objeto de Aprendizagem - Hash com Endereçamento Aberto
            </h1>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-4">
              Uma tabela hash com endereçamento aberto armazena todos os
              elementos diretamente no array. Quando ocorre uma colisão, a
              técnica de <strong>sondagem (probing)</strong> é usada para
              encontrar a próxima posição vazia na tabela.
            </p>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed">
              <strong>Métodos de sondagem:</strong> Linear (h + i), Quadrática
              (h + i²), ou Duplo Hash. O fator de carga (α = n/m) deve ser
              mantido abaixo de 0.7 para evitar degradação de performance. Não
              requer memória extra para ponteiros como no encadeamento.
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
            melhor as Tabelas Hash com Endereçamento Aberto! 🎉
          </p>
          <p className="text-sm mt-2 opacity-75">
            Continue praticando e explorando outras estruturas de dados.
          </p>
        </footer>
      </div>
    </div>
  );
}
