import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Zap } from "lucide-react";

interface VisualizerProps {
  customArray?: number[];
  customTarget?: number;
}

export default function Visualizer({
  customArray,
  customTarget,
}: VisualizerProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [found, setFound] = useState<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [comparisons, setComparisons] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(1000);
  const [currentLine, setCurrentLine] = useState<number>(0);

  useEffect(() => {
    if (!customArray || !isPlaying || currentIndex >= customArray.length) {
      return;
    }

    const timer = setTimeout(() => {
      setCurrentLine(2);
      setComparisons((prev) => prev + 1);

      if (customArray[currentIndex] === customTarget) {
        setFound(true);
        setIsPlaying(false);
        setCurrentLine(3);
      } else if (currentIndex === customArray.length - 1) {
        setFound(false);
        setIsPlaying(false);
        setCurrentLine(5);
      } else {
        setCurrentIndex((prev) => prev + 1);
        setCurrentLine(1);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [isPlaying, currentIndex, customArray, customTarget, speed]);

  const handlePlay = () => {
    if (currentIndex === -1) {
      setCurrentIndex(0);
      setCurrentLine(1);
    }
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleReset = () => {
    setCurrentIndex(-1);
    setFound(null);
    setIsPlaying(false);
    setComparisons(0);
    setCurrentLine(0);
  };

  const handleSpeedChange = () => {
    if (speed === 1000) setSpeed(500);
    else if (speed === 500) setSpeed(200);
    else setSpeed(1000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      {/* Controles */}
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <button
          onClick={handlePlay}
          disabled={isPlaying || found !== null}
          className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all! transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
        >
          <Play size={20} /> Play
        </button>
        <button
          onClick={handlePause}
          disabled={!isPlaying}
          className="flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all! transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
        >
          <Pause size={20} /> Pause
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all! transform hover:scale-105 shadow-lg"
        >
          <RotateCcw size={20} /> Reset
        </button>
        <button
          onClick={handleSpeedChange}
          className="flex items-center gap-2 px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-all! transform hover:scale-105 shadow-lg"
        >
          <Zap size={20} /> Velocidade:{" "}
          {speed === 1000 ? "Lenta" : speed === 500 ? "Média" : "Rápida"}
        </button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-linear-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-semibold mb-2 opacity-90">Comparações</h3>
          <p className="text-4xl font-bold">{comparisons}</p>
        </div>
        <div className="bg-linear-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-semibold mb-2 opacity-90">
            Valor Buscado
          </h3>
          <p className="text-4xl font-bold">{customTarget}</p>
        </div>
        <div className="bg-linear-to-br from-indigo-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-semibold mb-2 opacity-90">Status</h3>
          <p className="text-2xl font-bold">
            {found === null
              ? "Aguardando..."
              : found
              ? "✓ Encontrado!"
              : "✗ Não encontrado"}
          </p>
        </div>
      </div>

      {/* customArray Visual */}
      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          customArray de Busca
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          {!customArray
            ? null
            : customArray.map((value, index) => (
                <div
                  key={index}
                  className={`
                relative w-20 h-20 flex flex-col items-center justify-center rounded-lg font-bold text-xl
                transition-all! duration-300 transform
                ${
                  index === currentIndex && found === null
                    ? "bg-yellow-400 scale-110 shadow-2xl ring-4 ring-yellow-300"
                    : index < currentIndex && found === null
                    ? "bg-gray-300 opacity-60"
                    : index === currentIndex && found === true
                    ? "bg-green-500 text-white scale-110 shadow-2xl ring-4 ring-green-300"
                    : "bg-linear-to-br from-blue-400 to-blue-600 text-white shadow-lg hover:scale-105"
                }
              `}
                >
                  <span className="text-xs opacity-70 absolute text-blue -top-6">
                    índice {index}
                  </span>
                  {value}
                </div>
              ))}
        </div>
      </div>

      {/* Código com Highlight */}
      <div className="bg-gray-900 text-gray-100 rounded-xl shadow-2xl p-6 overflow-x-auto">
        <h3 className="text-xl font-bold mb-4 text-white">
          Código da Busca Linear
        </h3>
        <pre className="text-sm md:text-base">
          <code>
            <div
              className={currentLine === 0 ? "bg-blue-900 bg-opacity-50" : ""}
            >
              <span className="text-purple-400">function</span>{" "}
              <span className="text-yellow-300">buscaLinear</span>
              <span className="text-gray-400">(</span>
              <span className="text-orange-300">customArray</span>,{" "}
              <span className="text-orange-300">customTarget</span>
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div
              className={
                currentLine === 1
                  ? "bg-yellow-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"  "}
              <span className="text-purple-400">for</span>{" "}
              <span className="text-gray-400">(</span>
              <span className="text-purple-400">let</span> i ={" "}
              <span className="text-green-300">0</span>; i {"<"}{" "}
              customArray.length; i++<span className="text-gray-400">)</span>{" "}
              {"{"}
            </div>
            <div
              className={
                currentLine === 2
                  ? "bg-yellow-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"    "}
              <span className="text-purple-400">if</span>{" "}
              <span className="text-gray-400">(</span>
              customArray[i] === customTarget
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div
              className={
                currentLine === 3
                  ? "bg-green-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"      "}
              <span className="text-purple-400">return</span> i;
              <span className="text-gray-500"> // Elemento encontrado</span>
            </div>
            <div>{"    }"}</div>
            <div>{"  }"}</div>
            <div
              className={
                currentLine === 5
                  ? "bg-red-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"  "}
              <span className="text-purple-400">return</span>{" "}
              <span className="text-red-400">-1</span>;
              <span className="text-gray-500"> // Elemento não encontrado</span>
            </div>
            <div>{"}"}</div>
          </code>
        </pre>
      </div>

      {/* Complexidade */}
      <div className="mt-8 bg-linear-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-2xl p-6">
        <h3 className="text-2xl font-bold mb-4">Complexidade do Algoritmo</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm opacity-90">Melhor Caso:</p>
            <p className="text-3xl font-bold">O(1)</p>
          </div>
          <div>
            <p className="text-sm opacity-90">Caso Médio:</p>
            <p className="text-3xl font-bold">O(n/2)</p>
          </div>
          <div>
            <p className="text-sm opacity-90">Pior Caso:</p>
            <p className="text-3xl font-bold">O(n)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
