import { useState } from "react";
import { Play, RotateCcw, Maximize2 } from "lucide-react";

interface VisualizerProps {
  hashTable: (string | null)[];
  tableSize: number;
  rehashHistory: number[];
}

export default function Visualizer({
  hashTable,
  tableSize,
  rehashHistory,
}: VisualizerProps) {
  const [searchKey, setSearchKey] = useState<string>("");
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [found, setFound] = useState<boolean | null>(null);
  const [hashIndex, setHashIndex] = useState<number>(-1);
  const [probes, setProbes] = useState<number>(0);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const hashFunction = (key: string): number => {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash += key.charCodeAt(i);
    }
    return hash % tableSize;
  };

  const linearProbe = (hash: number, i: number): number => {
    return (hash + i) % tableSize;
  };

  const handleSearch = async () => {
    if (!searchKey.trim()) return;

    setIsSearching(true);
    setCurrentStep(1);
    setFound(null);
    setProbes(0);
    setHighlightedIndex(-1);

    const hash = hashFunction(searchKey);
    setHashIndex(hash);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setCurrentStep(2);
    let foundKey = false;
    let probeCount = 0;

    for (let i = 0; i < tableSize; i++) {
      probeCount++;
      const index = linearProbe(hash, i);
      setHighlightedIndex(index);
      setProbes(probeCount);

      await new Promise((resolve) => setTimeout(resolve, 600));

      if (hashTable[index] === searchKey) {
        foundKey = true;
        setFound(true);
        setCurrentStep(3);
        setIsSearching(false);
        return;
      }

      if (hashTable[index] === null) {
        setFound(false);
        setCurrentStep(4);
        setIsSearching(false);
        return;
      }
    }

    if (!foundKey) {
      setFound(false);
      setCurrentStep(4);
      setIsSearching(false);
    }
  };

  const handleReset = () => {
    setIsSearching(false);
    setCurrentStep(0);
    setFound(null);
    setHashIndex(-1);
    setProbes(0);
    setHighlightedIndex(-1);
    setSearchKey("");
  };

  const getTotalElements = () => {
    return hashTable.filter((item) => item !== null).length;
  };

  const getLoadFactor = () => {
    return (getTotalElements() / tableSize).toFixed(2);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Visualizador de Hash Dinâmico
      </h2>

      {/* Controles de Busca */}
      <div className="bg-white rounded-xl shadow-2xl p-3 lg:p-6 mb-8">
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
            disabled={isSearching}
            className="flex-1 px-1 sm:px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all"
            placeholder="Digite uma chave para buscar"
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          />
          <div className="grid col-span-2 gap-2 2xl:grid-cols-2 grid-cols-1 justify-end">
            <button
              onClick={handleSearch}
              disabled={!searchKey.trim() || isSearching}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              <Play size={20} />{" "}
              <span className="hidden sm:inline">Buscar</span>
            </button>
            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <RotateCcw size={20} />{" "}
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-indigo-100 p-4 rounded-lg text-center">
            <p className="text-sm text-indigo-800 font-semibold mb-1">
              Tamanho
            </p>
            <p className="text-3xl font-bold text-indigo-600">{tableSize}</p>
          </div>
          <div className="bg-purple-100 p-4 rounded-lg text-center">
            <p className="text-sm text-purple-800 font-semibold mb-1">
              Índice Hash
            </p>
            <p className="text-3xl font-bold text-purple-600">
              {hashIndex === -1 ? "-" : hashIndex}
            </p>
          </div>
          <div className="bg-violet-100 p-4 rounded-lg text-center">
            <p className="text-sm text-violet-800 font-semibold mb-1">
              Sondagens
            </p>
            <p className="text-3xl font-bold text-violet-600">{probes}</p>
          </div>
          <div className="bg-indigo-200 p-4 rounded-lg text-center">
            <p className="text-sm text-indigo-900 font-semibold mb-1">
              Fator α
            </p>
            <p className="text-3xl font-bold text-indigo-800">
              {getLoadFactor()}
            </p>
          </div>
          <div className="bg-purple-200 p-4 rounded-lg text-center">
            <p className="text-sm text-purple-900 font-semibold mb-1">Status</p>
            <p className="text-2xl font-bold text-purple-800">
              {found === null
                ? isSearching
                  ? "🔄"
                  : "⏸️"
                : found
                ? "✅"
                : "❌"}
            </p>
          </div>
        </div>
      </div>

      {/* Visualização da Tabela Hash */}
      <div className="bg-white rounded-xl shadow-2xl p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">
            Tabela Hash Dinâmica
          </h3>
          <div className="flex items-center gap-2 text-indigo-600">
            <Maximize2 size={20} />
            <span className="font-semibold">
              Crescimento: {rehashHistory.length - 1}×
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {hashTable.map((key, index) => {
            const isHighlighted = index === highlightedIndex;
            const isInitialHash = index === hashIndex;

            return (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                  isHighlighted
                    ? "bg-yellow-100 ring-4 ring-yellow-400 scale-105"
                    : isInitialHash && currentStep > 0
                    ? "bg-indigo-100 ring-2 ring-indigo-300"
                    : "bg-gray-50"
                }`}
              >
                {/* Índice */}
                <div
                  className={`flex items-center justify-center w-16 h-16 rounded-xl font-bold text-xl shrink-0 transition-all ${
                    isHighlighted
                      ? "bg-yellow-500 text-white scale-110"
                      : isInitialHash && currentStep > 0
                      ? "bg-indigo-400 text-white"
                      : "bg-indigo-500 text-white"
                  }`}
                >
                  [{index}]
                </div>

                {/* Conteúdo */}
                <div className="flex-1">
                  {key !== null ? (
                    <div
                      className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 inline-block ${
                        isHighlighted && isSearching
                          ? "bg-yellow-400 text-white scale-110 ring-4 ring-yellow-300"
                          : found && key === searchKey
                          ? "bg-green-600 text-white scale-110"
                          : "bg-linear-to-r from-indigo-400 to-purple-500 text-white"
                      }`}
                    >
                      {key}
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">vazio</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Código com Highlight */}
      <div className="bg-gray-900 text-gray-100 rounded-xl shadow-2xl p-6 overflow-x-auto mb-8">
        <h3 className="text-xl font-bold mb-4 text-white">
          Código de Rehashing
        </h3>
        <pre className="text-sm md:text-base">
          <code>
            <div
              className={currentStep === 0 ? "bg-blue-900 bg-opacity-50" : ""}
            >
              <span className="text-purple-400">function</span>{" "}
              <span className="text-yellow-300">rehash</span>
              <span className="text-gray-400">(</span>
              <span className="text-orange-300">oldTable</span>
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div>
              {"  "}
              <span className="text-purple-400">let</span> newSize ={" "}
              <span className="text-blue-300">nextPrime</span>(oldSize *{" "}
              <span className="text-green-400">2</span>);
            </div>
            <div>
              {"  "}
              <span className="text-purple-400">let</span> newTable ={" "}
              <span className="text-purple-400">new</span>{" "}
              <span className="text-blue-300">Array</span>(newSize).
              <span className="text-blue-300">fill</span>(
              <span className="text-red-400">null</span>);
            </div>
            <div>{"  "}</div>
            <div className="bg-green-900 bg-opacity-30">
              {"  "}
              <span className="text-gray-500">
                // Reinsere todos os elementos
              </span>
            </div>
            <div>
              {"  "}
              <span className="text-purple-400">for</span>{" "}
              <span className="text-gray-400">(</span>
              <span className="text-purple-400">let</span> key{" "}
              <span className="text-purple-400">of</span> oldTable
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div>
              {"    "}
              <span className="text-purple-400">if</span>{" "}
              <span className="text-gray-400">(</span>key !=={" "}
              <span className="text-red-400">null</span>
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div>
              {"      "}
              <span className="text-purple-400">let</span> hash ={" "}
              <span className="text-blue-300">hashFunction</span>(key, newSize);
            </div>
            <div>
              {"      "}
              <span className="text-purple-400">let</span> index ={" "}
              <span className="text-blue-300">findEmpty</span>(newTable, hash);
            </div>
            <div>{"      "}newTable[index] = key;</div>
            <div>{"    }"}</div>
            <div>{"  }"}</div>
            <div>{"  "}</div>
            <div>
              {"  "}
              <span className="text-purple-400">return</span> newTable;
            </div>
            <div>{"}"}</div>
          </code>
        </pre>
      </div>

      {/* Análise de Complexidade */}
      <div className="bg-linear-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-2xl p-6">
        <h3 className="text-2xl font-bold mb-4">
          Análise de Complexidade do Rehashing
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm opacity-90">Operação de Rehash:</p>
            <p className="text-3xl font-bold">O(n)</p>
            <p className="text-xs opacity-75 mt-1">
              Precisa reinserir todos os n elementos
            </p>
          </div>
          <div>
            <p className="text-sm opacity-90">Amortizado por Inserção:</p>
            <p className="text-3xl font-bold">O(1)</p>
            <p className="text-xs opacity-75 mt-1">
              Rehash é raro, custo distribuído
            </p>
          </div>
          <div>
            <p className="text-sm opacity-90">Frequência:</p>
            <p className="text-3xl font-bold">log n</p>
            <p className="text-xs opacity-75 mt-1">
              Tabela dobra logaritmicamente
            </p>
          </div>
        </div>
        <div className="mt-4 bg-white bg-opacity-20 p-4 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>💡 Insight:</strong> Embora o rehash custe O(n), ele ocorre
            tão raramente (a cada duplicação de tamanho) que o custo amortizado
            por inserção permanece O(1) constante!
          </p>
        </div>
      </div>
    </div>
  );
}
