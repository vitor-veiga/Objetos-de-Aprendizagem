import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";

interface VisualizerProps {
  hashTable: Map<number, string[]>;
  tableSize: number;
}

export default function Visualizer({ hashTable, tableSize }: VisualizerProps) {
  const [searchKey, setSearchKey] = useState<string>("");
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [found, setFound] = useState<boolean | null>(null);
  const [hashIndex, setHashIndex] = useState<number>(-1);
  const [comparisons, setComparisons] = useState<number>(0);
  const [highlightedKey, setHighlightedKey] = useState<string>("");

  const hashFunction = (key: string): number => {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash += key.charCodeAt(i);
    }
    return hash % tableSize;
  };

  const handleSearch = () => {
    if (!searchKey.trim()) return;

    setIsSearching(true);
    setCurrentStep(1);
    setFound(null);
    setComparisons(0);
    setHighlightedKey("");

    const index = hashFunction(searchKey);
    setHashIndex(index);

    setTimeout(() => {
      setCurrentStep(2);
      if (hashTable.has(index)) {
        const list = hashTable.get(index)!;
        let found = false;
        let comps = 0;

        for (let i = 0; i < list.length; i++) {
          comps++;
          setComparisons(comps);
          setHighlightedKey(list[i]);

          if (list[i] === searchKey) {
            found = true;
            setTimeout(() => {
              setFound(true);
              setCurrentStep(3);
              setIsSearching(false);
            }, 800);
            return;
          }
        }

        if (!found) {
          setTimeout(() => {
            setFound(false);
            setCurrentStep(4);
            setIsSearching(false);
          }, 800);
        }
      } else {
        setTimeout(() => {
          setFound(false);
          setCurrentStep(4);
          setIsSearching(false);
        }, 500);
      }
    }, 1000);
  };

  const handleReset = () => {
    setIsSearching(false);
    setCurrentStep(0);
    setFound(null);
    setHashIndex(-1);
    setComparisons(0);
    setHighlightedKey("");
    setSearchKey("");
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Visualizador de Busca
      </h2>

      {/* Controles de Busca */}
      <div className="bg-white rounded-xl shadow-2xl p-3 lg:p-6 mb-8">
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
            disabled={isSearching}
            className="flex-1 px-1 sm:px-3 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all"
            placeholder="Digite uma chave para buscar"
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          />
          <div className="grid col-span-2 gap-2 2xl:grid-cols-2 grid-cols-1 justify-end">
            <button
              onClick={handleSearch}
              disabled={!searchKey.trim() || isSearching}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              <Play size={20} />
              <span className="hidden sm:inline">Buscar</span>
            </button>
            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <RotateCcw size={20} />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-100 p-4 rounded-lg text-center">
            <p className="text-sm text-green-800 font-semibold mb-1">
              Índice Hash
            </p>
            <p className="text-3xl font-bold text-green-600">
              {hashIndex === -1 ? "-" : hashIndex}
            </p>
          </div>
          <div className="bg-emerald-100 p-4 rounded-lg text-center">
            <p className="text-sm text-emerald-800 font-semibold mb-1">
              Comparações
            </p>
            <p className="text-3xl font-bold text-emerald-600">{comparisons}</p>
          </div>
          <div className="bg-teal-100 p-4 rounded-lg text-center">
            <p className="text-sm text-teal-800 font-semibold mb-1">Passo</p>
            <p className="text-3xl font-bold text-teal-600">{currentStep}</p>
          </div>
          <div className="bg-cyan-100 p-4 rounded-lg text-center">
            <p className="text-sm text-cyan-800 font-semibold mb-1">Status</p>
            <p className="text-2xl font-bold text-cyan-600">
              {found === null
                ? isSearching
                  ? "🔄 Buscando"
                  : "⏸️ Aguardando"
                : found
                ? "✅ Encontrado!"
                : "❌ Não encontrado"}
            </p>
          </div>
        </div>
      </div>

      {/* Visualização da Tabela Hash */}
      <div className="bg-white rounded-xl shadow-2xl p-6 mb-8">
        <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Tabela Hash com Encadeamento
        </h3>

        <div className="space-y-4">
          {Array.from({ length: tableSize }, (_, i) => i).map((index) => {
            const isHighlightedIndex = index === hashIndex;
            const list = hashTable.get(index) || [];

            return (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                  isHighlightedIndex
                    ? "bg-yellow-100 ring-4 ring-yellow-400 scale-105"
                    : "bg-gray-50"
                }`}
              >
                {/* Índice */}
                <div
                  className={`flex items-center justify-center w-16 h-16 rounded-xl font-bold text-xl shrink-0 transition-all ${
                    isHighlightedIndex
                      ? "bg-yellow-500 text-white scale-110"
                      : "bg-green-500 text-white"
                  }`}
                >
                  [{index}]
                </div>

                {/* Lista Encadeada */}
                <div className="flex-1 flex items-center gap-2 overflow-x-auto">
                  {list.length === 0 ? (
                    <span className="text-gray-400 italic">null</span>
                  ) : (
                    list.map((key, keyIndex) => (
                      <div key={keyIndex} className="flex items-center gap-2">
                        <div
                          className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                            highlightedKey === key && isSearching
                              ? "bg-yellow-400 text-white scale-110 ring-4 ring-yellow-300"
                              : found && highlightedKey === key
                              ? "bg-green-600 text-white scale-110"
                              : "bg-linear-to-r from-green-400 to-emerald-500 text-white"
                          }`}
                        >
                          {key}
                        </div>
                        {keyIndex < list.length - 1 && (
                          <span className="text-gray-400 font-bold text-xl">
                            →
                          </span>
                        )}
                      </div>
                    ))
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
          Código de Busca em Hash Encadeado
        </h3>
        <pre className="text-sm md:text-base">
          <code>
            <div
              className={currentStep === 0 ? "bg-blue-900 bg-opacity-50" : ""}
            >
              <span className="text-purple-400">function</span>{" "}
              <span className="text-yellow-300">buscarHash</span>
              <span className="text-gray-400">(</span>
              <span className="text-orange-300">key</span>
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div
              className={
                currentStep === 1
                  ? "bg-yellow-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"  "}
              <span className="text-purple-400">let</span> index ={" "}
              <span className="text-blue-300">hash</span>(key);
              <span className="text-gray-500"> // Calcula o índice</span>
            </div>
            <div
              className={
                currentStep === 2
                  ? "bg-yellow-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"  "}
              <span className="text-purple-400">let</span> node = table[index];
              <span className="text-gray-500"> // Acessa a lista</span>
            </div>
            <div>
              {"  "}
              <span className="text-purple-400">while</span>{" "}
              <span className="text-gray-400">(</span>node !=={" "}
              <span className="text-red-400">null</span>
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div
              className={
                currentStep === 2
                  ? "bg-yellow-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"    "}
              <span className="text-purple-400">if</span>{" "}
              <span className="text-gray-400">(</span>node.key === key
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div
              className={
                currentStep === 3
                  ? "bg-green-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"      "}
              <span className="text-purple-400">return</span> node.value;
              <span className="text-gray-500"> // Encontrou!</span>
            </div>
            <div>{"    }"}</div>
            <div>
              {"    "}node = node.next;
              <span className="text-gray-500"> // Próximo na lista</span>
            </div>
            <div>{"  }"}</div>
            <div
              className={
                currentStep === 4
                  ? "bg-red-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"  "}
              <span className="text-purple-400">return</span>{" "}
              <span className="text-red-400">null</span>;
              <span className="text-gray-500"> // Não encontrou</span>
            </div>
            <div>{"}"}</div>
          </code>
        </pre>
      </div>

      {/* Complexidade */}
      <div className="bg-linear-to-r from-green-500 to-emerald-600 text-white rounded-xl shadow-2xl p-6">
        <h3 className="text-2xl font-bold mb-4">Complexidade do Algoritmo</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm opacity-90">Melhor Caso:</p>
            <p className="text-3xl font-bold">O(1)</p>
            <p className="text-xs opacity-75 mt-1">
              Elemento no início da lista
            </p>
          </div>
          <div>
            <p className="text-sm opacity-90">Caso Médio:</p>
            <p className="text-3xl font-bold">O(1 + α)</p>
            <p className="text-xs opacity-75 mt-1">α = fator de carga</p>
          </div>
          <div>
            <p className="text-sm opacity-90">Pior Caso:</p>
            <p className="text-3xl font-bold">O(n)</p>
            <p className="text-xs opacity-75 mt-1">
              Todas as chaves no mesmo índice
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
