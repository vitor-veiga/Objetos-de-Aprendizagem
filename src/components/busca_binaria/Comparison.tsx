import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

export default function Comparison() {
  const [array] = useState<number[]>([3, 7, 12, 15, 19, 23, 31, 42, 58, 67]);
  const [target] = useState<number>(42);

  // Estado Busca Linear
  const [linearIndex, setLinearIndex] = useState<number>(-1);
  const [linearFound, setLinearFound] = useState<boolean | null>(null);
  const [linearComparisons, setLinearComparisons] = useState<number>(0);
  const [linearPlaying, setLinearPlaying] = useState<boolean>(false);

  // Estado Busca Binária
  const [binaryLeft, setBinaryLeft] = useState<number>(0);
  const [binaryRight, setBinaryRight] = useState<number>(array.length - 1);
  const [binaryMid, setBinaryMid] = useState<number>(-1);
  const [binaryFound, setBinaryFound] = useState<boolean | null>(null);
  const [binaryComparisons, setBinaryComparisons] = useState<number>(0);
  const [binaryPlaying, setBinaryPlaying] = useState<boolean>(false);

  const [speed] = useState<number>(800);

  // Busca Linear
  useEffect(() => {
    if (!linearPlaying || linearIndex >= array.length) return;

    const timer = setTimeout(() => {
      setLinearComparisons((prev) => prev + 1);

      if (array[linearIndex] === target) {
        setLinearFound(true);
        setLinearPlaying(false);
      } else if (linearIndex === array.length - 1) {
        setLinearFound(false);
        setLinearPlaying(false);
      } else {
        setLinearIndex((prev) => prev + 1);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [linearPlaying, linearIndex, array, target, speed]);

  // Busca Binária
  useEffect(() => {
    if (!binaryPlaying) return;

    const timer = setTimeout(() => {
      if (binaryLeft > binaryRight) {
        setBinaryFound(false);
        setBinaryPlaying(false);
        return;
      }
      const mid = Math.floor((binaryLeft + binaryRight) / 2);
      setBinaryMid(mid);
      setBinaryComparisons((prev) => prev + 1);

      if (array[mid] === target) {
        setBinaryFound(true);
        setBinaryPlaying(false);
      } else if (array[mid] < target) {
        setBinaryLeft(mid + 1);
      } else {
        setBinaryRight(mid - 1);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [binaryPlaying, binaryLeft, binaryRight, array, target, speed]);

  const handleStart = () => {
    setLinearIndex(0);
    setLinearPlaying(true);
    setBinaryPlaying(true);
  };

  const handlePause = () => {
    setLinearPlaying(false);
    setBinaryPlaying(false);
  };

  const handleReset = () => {
    setLinearIndex(-1);
    setLinearFound(null);
    setLinearComparisons(0);
    setLinearPlaying(false);

    setBinaryLeft(0);
    setBinaryRight(array.length - 1);
    setBinaryMid(-1);
    setBinaryFound(null);
    setBinaryComparisons(0);
    setBinaryPlaying(false);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-gray-800">
        Busca Binária vs Busca Linear
      </h2>
      <p className="text-center text-gray-600 mb-8 text-lg">
        Veja como a busca binária é mais eficiente que a busca linear!
      </p>

      {/* Controles */}
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <button
          onClick={handleStart}
          disabled={linearPlaying || binaryPlaying || linearFound !== null}
          className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
        >
          <Play size={20} /> Iniciar Comparação
        </button>
        <button
          onClick={handlePause}
          disabled={!linearPlaying && !binaryPlaying}
          className="flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
        >
          <Pause size={20} /> Pausar
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
        >
          <RotateCcw size={20} /> Reiniciar
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Busca Binária - Destaque */}
        <div className="bg-white rounded-xl shadow-2xl p-6 ring-2 ring-blue-400">
          <h3 className="text-2xl font-bold mb-4 text-blue-600">
            ⚡ Busca Binária
          </h3>

          <div className="bg-blue-100 p-4 rounded-lg mb-4">
            <p className="text-sm text-blue-800 mb-2">
              <strong>Funcionamento:</strong> Divide o array ao meio a cada
              iteração
            </p>
            <p className="text-2xl font-bold text-blue-600">
              Comparações: {binaryComparisons}
            </p>
            <p className="text-lg font-semibold mt-2">
              {binaryFound === null
                ? "🔄 Buscando..."
                : binaryFound
                ? "✅ Encontrado!"
                : "❌ Não encontrado"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {array.map((value, index) => (
              <div
                key={index}
                className={`
                  w-16 h-16 flex items-center justify-center rounded-lg font-bold text-lg
                  transition-all duration-300
                  ${
                    index === binaryMid && binaryFound === null
                      ? "bg-yellow-400 scale-110 shadow-xl"
                      : index === binaryMid && binaryFound === true
                      ? "bg-green-500 text-white scale-110 shadow-xl"
                      : index >= binaryLeft &&
                        index <= binaryRight &&
                        binaryFound === null
                      ? "bg-blue-500 text-white"
                      : "bg-gray-300"
                  }
                `}
              >
                {value}
              </div>
            ))}
          </div>

          <div className="mt-4 bg-gray-100 p-4 rounded-lg">
            <p className="text-sm font-semibold">Complexidade:</p>
            <p className="text-xl font-bold text-gray-700">O(log n)</p>
            <p className="text-xs text-gray-600 mt-1">
              Cresce logaritmicamente - muito mais eficiente!
            </p>
          </div>
        </div>

        {/* Busca Linear */}
        <div className="bg-white rounded-xl shadow-2xl p-6">
          <h3 className="text-2xl font-bold mb-4 text-purple-600">
            🔍 Busca Linear
          </h3>

          <div className="bg-purple-100 p-4 rounded-lg mb-4">
            <p className="text-sm text-purple-800 mb-2">
              <strong>Funcionamento:</strong> Percorre sequencialmente cada
              elemento
            </p>
            <p className="text-2xl font-bold text-purple-600">
              Comparações: {linearComparisons}
            </p>
            <p className="text-lg font-semibold mt-2">
              {linearFound === null
                ? "🔄 Buscando..."
                : linearFound
                ? "✅ Encontrado!"
                : "❌ Não encontrado"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {array.map((value, index) => (
              <div
                key={index}
                className={`
                  w-16 h-16 flex items-center justify-center rounded-lg font-bold text-lg
                  transition-all duration-300
                  ${
                    index === linearIndex && linearFound === null
                      ? "bg-yellow-400 scale-110 shadow-xl"
                      : index < linearIndex && linearFound === null
                      ? "bg-gray-300"
                      : index === linearIndex && linearFound === true
                      ? "bg-green-500 text-white scale-110 shadow-xl"
                      : "bg-purple-500 text-white"
                  }
                `}
              >
                {value}
              </div>
            ))}
          </div>

          <div className="mt-4 bg-gray-100 p-4 rounded-lg">
            <p className="text-sm font-semibold">Complexidade:</p>
            <p className="text-xl font-bold text-gray-700">O(n)</p>
            <p className="text-xs text-gray-600 mt-1">
              Cresce linearmente com o tamanho do array
            </p>
          </div>
        </div>
      </div>

      {/* Tabela Comparativa */}
      <div className="mt-8 bg-white rounded-xl shadow-2xl p-6 overflow-x-auto">
        <h3 className="text-2xl font-bold mb-4 text-gray-800">
          📊 Comparação Detalhada
        </h3>
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">Característica</th>
              <th className="p-3 text-center">Busca Binária</th>
              <th className="p-3 text-center">Busca Linear</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-semibold">Complexidade</td>
              <td className="p-3 text-center text-blue-600 font-bold">
                O(log n)
              </td>
              <td className="p-3 text-center text-purple-600 font-bold">
                O(n)
              </td>
            </tr>
            <tr className="border-b bg-gray-50">
              <td className="p-3 font-semibold">Array Ordenado?</td>
              <td className="p-3 text-center">✅ Obrigatório</td>
              <td className="p-3 text-center">❌ Não necessário</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Melhor Caso</td>
              <td className="p-3 text-center">O(1) - elemento do meio</td>
              <td className="p-3 text-center">O(1) - primeiro elemento</td>
            </tr>
            <tr className="border-b bg-gray-50">
              <td className="p-3 font-semibold">Pior Caso</td>
              <td className="p-3 text-center">O(log n)</td>
              <td className="p-3 text-center">O(n) - último ou não existe</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Uso Ideal</td>
              <td className="p-3 text-center">Arrays grandes e ordenados</td>
              <td className="p-3 text-center">
                Arrays pequenos ou não ordenados
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Info Adicional */}
      <div className="mt-8 bg-linear-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-400 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-blue-800 mb-2">
          💡 Vantagens da Busca Binária
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <p className="font-semibold text-blue-700 mb-2">
              🚀 Performance Superior:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Muito mais rápida em arrays grandes</li>
              <li>Reduz drasticamente o número de comparações</li>
              <li>Escala bem com o crescimento dos dados</li>
              <li>Complexidade logarítmica O(log n)</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-cyan-700 mb-2">⚠️ Requisitos:</p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Array deve estar ordenado</li>
              <li>Acesso aleatório aos elementos</li>
              <li>Overhead de ordenação se array não ordenado</li>
              <li>Mais complexa de implementar</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Exemplo Prático */}
      <div className="mt-8 bg-linear-to-r from-green-50 to-emerald-50 border-l-4 border-green-400 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-green-800 mb-3">
          📈 Exemplo Prático de Diferença
        </h4>
        <p className="text-gray-700 mb-3">
          Para um array com <strong>1.000.000 de elementos</strong>:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="font-semibold text-blue-700">Busca Binária:</p>
            <p className="text-3xl font-bold text-blue-600">~20</p>
            <p className="text-sm text-gray-600">comparações no pior caso</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="font-semibold text-purple-700">Busca Linear:</p>
            <p className="text-3xl font-bold text-purple-600">1.000.000</p>
            <p className="text-sm text-gray-600">comparações no pior caso</p>
          </div>
        </div>
        <p className="text-sm text-gray-700 mt-4 italic">
          A busca binária é <strong>50.000 vezes mais rápida</strong> neste
          cenário!
        </p>
      </div>
    </div>
  );
}
