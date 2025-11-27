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
  const [left, setLeft] = useState<number>(0);
  const [right, setRight] = useState<number>(-1);
  const [mid, setMid] = useState<number>(-1);
  const [found, setFound] = useState<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [comparisons, setComparisons] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(1000);
  const [currentLine, setCurrentLine] = useState<number>(0);
  const [step, setStep] = useState<string>("");

  useEffect(() => {
    if (
      !customArray ||
      !isPlaying ||
      found !== null ||
      customTarget === undefined
    ) {
      return;
    }

    const timer = setTimeout(() => {
      if (left > right) {
        setFound(false);
        setIsPlaying(false);
        setCurrentLine(10);
        setStep("Elemento não encontrado");
        return;
      }

      const newMid = Math.floor((left + right) / 2);
      setMid(newMid);
      setCurrentLine(3);
      setComparisons((prev) => prev + 1);

      setTimeout(() => {
        setCurrentLine(4);
        if (customArray[newMid] === customTarget) {
          setFound(true);
          setIsPlaying(false);
          setCurrentLine(5);
          setStep(`Elemento encontrado no índice ${newMid}!`);
        } else if (customArray[newMid] < customTarget) {
          setStep(
            `${customArray[newMid]} < ${customTarget}: buscar na metade direita`
          );
          setCurrentLine(7);
          setTimeout(() => {
            setLeft(newMid + 1);
          }, speed / 2);
        } else {
          setStep(
            `${customArray[newMid]} > ${customTarget}: buscar na metade esquerda`
          );
          setCurrentLine(9);
          setTimeout(() => {
            setRight(newMid - 1);
          }, speed / 2);
        }
      }, speed / 2);
    }, speed);

    return () => clearTimeout(timer);
  }, [isPlaying, left, right, customArray, customTarget, speed, found]);

  const handlePlay = () => {
    if (!customArray) return;

    if (right === -1) {
      setRight(customArray.length - 1);
      setCurrentLine(1);
    }
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleReset = () => {
    setLeft(0);
    setRight(-1);
    setMid(-1);
    setFound(null);
    setIsPlaying(false);
    setComparisons(0);
    setCurrentLine(0);
    setStep("");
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
          className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
        >
          <Play size={20} /> Play
        </button>
        <button
          onClick={handlePause}
          disabled={!isPlaying}
          className="flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
        >
          <Pause size={20} /> Pause
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
        >
          <RotateCcw size={20} /> Reset
        </button>
        <button
          onClick={handleSpeedChange}
          className="flex items-center gap-2 px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
        >
          <Zap size={20} /> Velocidade:{" "}
          {speed === 1000 ? "Lenta" : speed === 500 ? "Média" : "Rápida"}
        </button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-linear-to-br from-blue-500 to-cyan-600 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-semibold mb-2 opacity-90">Comparações</h3>
          <p className="text-4xl font-bold">{comparisons}</p>
        </div>
        <div className="bg-linear-to-br from-cyan-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
          <h3 className="text-sm font-semibold mb-2 opacity-90">
            Valor Buscado
          </h3>
          <p className="text-4xl font-bold">{customTarget}</p>
        </div>
        <div className="bg-linear-to-br from-blue-600 to-indigo-600 text-white p-6 rounded-xl shadow-lg">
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

      {/* Passo Atual */}
      {step && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-6">
          <p className="text-blue-800 font-semibold">{step}</p>
        </div>
      )}

      {/* Array Visual */}
      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Visualização da Busca Binária
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          {!customArray
            ? null
            : customArray.map((value, index) => {
                const isLeftPointer = index === left && right !== -1;
                const isRightPointer = index === right && right !== -1;
                const isMidPointer = index === mid;
                const isInRange =
                  index >= left && index <= right && right !== -1;
                const isFound = found && index === mid;

                return (
                  <div key={index} className="relative">
                    {/* Indicadores de ponteiros */}
                    <div className="absolute -top-8 left-0 right-0 flex justify-center gap-1 text-xs font-bold">
                      {isLeftPointer && (
                        <span className="text-green-600">L</span>
                      )}
                      {isMidPointer && (
                        <span className="text-yellow-600">M</span>
                      )}
                      {isRightPointer && (
                        <span className="text-red-600">R</span>
                      )}
                    </div>

                    <div
                      className={`
                      w-20 h-20 flex flex-col items-center justify-center rounded-lg font-bold text-xl
                      transition-all duration-300 transform
                      ${
                        isFound
                          ? "bg-green-500 text-white scale-110 shadow-2xl ring-4 ring-green-300"
                          : isMidPointer
                          ? "bg-yellow-400 scale-110 shadow-2xl ring-4 ring-yellow-300"
                          : isInRange
                          ? "bg-linear-to-br from-blue-400 to-cyan-600 text-white shadow-lg"
                          : "bg-gray-300 opacity-40"
                      }
                    `}
                    >
                      <span className="text-xs opacity-70 absolute -bottom-6">
                        [{index}]
                      </span>
                      {value}
                    </div>
                  </div>
                );
              })}
        </div>
        <div className="mt-8 flex justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>L - Left (Esquerda)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-400 rounded"></div>
            <span>M - Mid (Meio)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>R - Right (Direita)</span>
          </div>
        </div>
      </div>

      {/* Código com Highlight */}
      <div className="bg-gray-900 text-gray-100 rounded-xl shadow-2xl p-6 overflow-x-auto">
        <h3 className="text-xl font-bold mb-4 text-white">
          Código da Busca Binária
        </h3>
        <pre className="text-sm md:text-base">
          <code>
            <div
              className={currentLine === 0 ? "bg-blue-900 bg-opacity-50" : ""}
            >
              <span className="text-purple-400">function</span>{" "}
              <span className="text-yellow-300">buscaBinaria</span>
              <span className="text-gray-400">(</span>
              <span className="text-orange-300">arr</span>,{" "}
              <span className="text-orange-300">target</span>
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
              <span className="text-purple-400">let</span> left ={" "}
              <span className="text-green-300">0</span>, right = arr.length -{" "}
              <span className="text-green-300">1</span>;
            </div>
            <div>
              {"  "}
              <span className="text-purple-400">while</span>{" "}
              <span className="text-gray-400">(</span>left {"<="} right
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div
              className={
                currentLine === 3
                  ? "bg-yellow-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"    "}
              <span className="text-purple-400">let</span> mid ={" "}
              <span className="text-blue-300">Math.floor</span>((left + right) /{" "}
              <span className="text-green-300">2</span>);
            </div>
            <div
              className={
                currentLine === 4
                  ? "bg-yellow-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"    "}
              <span className="text-purple-400">if</span>{" "}
              <span className="text-gray-400">(</span>arr[mid] === target
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div
              className={
                currentLine === 5
                  ? "bg-green-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"      "}
              <span className="text-purple-400">return</span> mid;
              <span className="text-gray-500"> // Encontrado!</span>
            </div>
            <div>{"    }"}</div>
            <div
              className={
                currentLine === 7
                  ? "bg-yellow-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"    "}
              <span className="text-purple-400">else if</span>{" "}
              <span className="text-gray-400">(</span>arr[mid] {"<"} target
              <span className="text-gray-400">)</span> {"{"}
            </div>
            <div>
              {"      "}left = mid + <span className="text-green-300">1</span>;
              <span className="text-gray-500"> // Buscar à direita</span>
            </div>
            <div
              className={
                currentLine === 9
                  ? "bg-yellow-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"    }"}
              <span className="text-purple-400"> else </span>
              {"{"}
            </div>
            <div>
              {"      "}right = mid - <span className="text-green-300">1</span>;
              <span className="text-gray-500"> // Buscar à esquerda</span>
            </div>
            <div>{"    }"}</div>
            <div>{"  }"}</div>
            <div
              className={
                currentLine === 10
                  ? "bg-red-900 bg-opacity-50 animate-pulse"
                  : ""
              }
            >
              {"  "}
              <span className="text-purple-400">return</span>{" "}
              <span className="text-red-400">-1</span>;
              <span className="text-gray-500"> // Não encontrado</span>
            </div>
            <div>{"}"}</div>
          </code>
        </pre>
      </div>

      {/* Complexidade */}
      <div className="mt-8 bg-linear-to-r from-blue-500 to-cyan-600 text-white rounded-xl shadow-2xl p-6">
        <h3 className="text-2xl font-bold mb-4">Complexidade do Algoritmo</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm opacity-90">Melhor Caso:</p>
            <p className="text-3xl font-bold">O(1)</p>
            <p className="text-xs opacity-75 mt-1">
              Elemento no meio na primeira tentativa
            </p>
          </div>
          <div>
            <p className="text-sm opacity-90">Caso Médio:</p>
            <p className="text-3xl font-bold">O(log n)</p>
            <p className="text-xs opacity-75 mt-1">
              Divide o array pela metade
            </p>
          </div>
          <div>
            <p className="text-sm opacity-90">Pior Caso:</p>
            <p className="text-3xl font-bold">O(log n)</p>
            <p className="text-xs opacity-75 mt-1">
              Elemento no início/fim ou não existe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
