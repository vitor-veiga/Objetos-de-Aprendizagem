import { useState } from "react";
import { Plus, Trash2, Shuffle } from "lucide-react";

interface InputSectionProps {
  onArrayChange: (array: number[]) => void;
}

export default function InputSection({ onArrayChange }: InputSectionProps) {
  const [inputValue, setInputValue] = useState<string>("");
  const [arrayValues, setArrayValues] = useState<number[]>([
    3, 6, 7, 9, 12, 17, 19, 21, 25, 26,
  ]);

  const sortArray = (array: number[]) => {
    return [...array].sort((a, b) => a - b);
  };

  const handleAddValue = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num) && arrayValues.length < 20 && !arrayValues.includes(num)) {
      const newArray = sortArray([...arrayValues, num]);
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
    const size = Math.floor(Math.random() * 8) + 5;
    const newArray = sortArray(
      Array.from(
        { length: size },
        () => Math.floor(Math.random() * 100) + 1
      ).filter((v, i, arr) => arr.indexOf(v) === i)
    );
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
        Construa sua Skip List
      </h2>

      <div className="mb-6 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-lg">
        <p className="text-amber-800 font-semibold mb-1">
          🎲 Estrutura Probabilística
        </p>
        <p className="text-sm text-amber-700">
          A altura de cada nó é determinada aleatoriamente, criando "atalhos"
          naturais através dos níveis superiores.
        </p>
      </div>

      <div className="mb-6">
        <label className="block text-lg font-semibold text-gray-700 mb-3 text-center">
          Adicione valores únicos (máximo 20 elementos):
        </label>
        <div className="flex gap-2 mb-4 justify-center">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="px-1 sm:px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-amber-200 focus:border-amber-500 transition-all 2xl:text-lg text-sm"
            placeholder="Digite um número"
          />
          <div className="grid col-span-2 gap-2 2xl:grid-cols-2 grid-cols-1 justify-end">
            <button
              onClick={handleAddValue}
              disabled={arrayValues.length >= 20}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              <Plus size={20} />{" "}
              <span className="hidden sm:inline">Adicionar</span>
            </button>
            <button
              onClick={handleRandomArray}
              className="items-center justify-center flex gap-2 px-6 py-3 bg-linear-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <Shuffle size={20} />{" "}
              <span className="hidden sm:inline">Aleatório</span>
            </button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">
            Valores na Skip List ({arrayValues.length} elementos - ordenados):
          </h3>
          <div className="flex flex-wrap gap-2">
            {arrayValues.map((value, index) => (
              <div
                key={index}
                className="group relative flex items-center gap-2 px-4 py-2 bg-linear-to-r from-amber-500 to-yellow-600 text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-all"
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
                Skip List vazia. Adicione alguns números!
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
        <p className="text-sm text-yellow-800">
          <strong>💡 Dica:</strong> Skip Lists combinam a simplicidade de listas
          encadeadas com a eficiência de busca O(log n) através de múltiplos
          níveis!
        </p>
      </div>
    </div>
  );
}
