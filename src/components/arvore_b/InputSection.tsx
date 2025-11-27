import { useState } from "react";
import { Plus, Trash2, Shuffle } from "lucide-react";

interface InputSectionProps {
  onArrayChange: (array: number[]) => void;
}

export default function InputSection({ onArrayChange }: InputSectionProps) {
  const [inputValue, setInputValue] = useState<string>("");
  const [arrayValues, setArrayValues] = useState<number[]>([
    10, 20, 30, 40, 50, 60, 70, 80, 90, 100,
  ]);

  const handleAddValue = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num) && arrayValues.length < 25 && !arrayValues.includes(num)) {
      const newArray = [...arrayValues, num];
      setArrayValues(newArray);
      onArrayChange(newArray);
      setInputValue("");
    }
  };

  const handleRemoveValue = (index: number) => {
    const newArray = arrayValues.filter((_, i) => i !== index);
    setArrayValues(newArray);
    onArrayChange(newArray);
  };

  const handleRandomArray = () => {
    const size = Math.floor(Math.random() * 10) + 8;
    const newArray = Array.from(
      { length: size },
      () => Math.floor(Math.random() * 150) + 1
    ).filter((v, i, arr) => arr.indexOf(v) === i);
    setArrayValues(newArray);
    onArrayChange(newArray);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddValue();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-2xl mb-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Construa sua Árvore B
      </h2>

      <div className="mb-6 p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-lg">
        <p className="text-indigo-800 font-semibold mb-1">
          🌳 Múltiplas Chaves por Nó
        </p>
        <p className="text-sm text-indigo-700">
          A árvore B armazena múltiplas chaves em cada nó, otimizando acessos ao
          disco e mantendo a altura mínima.
        </p>
      </div>

      <div className="mb-6">
        <label className="block text-lg font-semibold text-gray-700 mb-3 text-center">
          Adicione valores únicos (máximo 25 elementos):
        </label>
        <div className="flex gap-2 mb-4 justify-center">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="px-1 sm:px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all 2xl:text-lg text-sm"
            placeholder="Digite um número"
          />
          <div className="grid col-span-2 gap-2 2xl:grid-cols-2 grid-cols-1 justify-end">
            <button
              onClick={handleAddValue}
              disabled={arrayValues.length >= 25}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              <Plus size={20} />{" "}
              <span className="hidden sm:inline">Adicionar</span>
            </button>
            <button
              onClick={handleRandomArray}
              className="items-center justify-center flex gap-2 px-6 py-3 bg-linear-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <Shuffle size={20} />{" "}
              <span className="hidden sm:inline">Aleatório</span>
            </button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">
            Valores na árvore ({arrayValues.length} elementos):
          </h3>
          <div className="flex flex-wrap gap-2">
            {arrayValues.map((value, index) => (
              <div
                key={index}
                className="group relative flex items-center gap-2 px-4 py-2 bg-linear-to-r from-indigo-500 to-purple-600 text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-all"
              >
                <span>{value}</span>
                <button
                  onClick={() => handleRemoveValue(index)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2
                    size={16}
                    className="text-red-200 hover:text-red-300"
                  />
                </button>
              </div>
            ))}
            {arrayValues.length === 0 && (
              <p className="text-gray-400 italic">
                Árvore vazia. Adicione alguns números!
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
        <p className="text-sm text-purple-800">
          <strong>💡 Dica:</strong> Observe como cada nó pode conter múltiplas
          chaves, reduzindo a altura da árvore e otimizando operações de I/O!
        </p>
      </div>
    </div>
  );
}
