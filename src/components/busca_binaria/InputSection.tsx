import { useState } from "react";
import { Plus, Trash2, Shuffle, Target, ArrowUpDown } from "lucide-react";

interface InputSectionProps {
  onArrayChange: (array: number[]) => void;
  onTargetChange: (target: number) => void;
}

export default function InputSection({
  onArrayChange,
  onTargetChange,
}: InputSectionProps) {
  const [inputValue, setInputValue] = useState<string>("");
  const [arrayValues, setArrayValues] = useState<number[]>([
    3, 7, 12, 15, 19, 23, 31, 42, 55, 68,
  ]);
  const [targetValue, setTargetValue] = useState<number>(23);

  const sortArray = (array: number[]) => {
    return [...array].sort((a, b) => a - b);
  };

  const handleAddValue = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num) && arrayValues.length < 20) {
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
    const size = Math.floor(Math.random() * 8) + 5; // 5 a 12 elementos
    const newArray = sortArray(
      Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 1)
    );
    setArrayValues(newArray);
    onArrayChange(newArray);
  };

  const handleTargetChange = (value: string) => {
    const num = parseInt(value);
    if (!isNaN(num) || value === "") {
      setTargetValue(num || 0);
      onTargetChange(num || 0);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddValue();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-2xl mb-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Personalize sua Busca
      </h2>

      {/* Alerta sobre ordenação */}
      <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
        <div className="flex items-start gap-3">
          <ArrowUpDown className="text-blue-600 shrink-0 mt-1" size={24} />
          <div>
            <p className="text-blue-800 font-semibold mb-1">
              ℹ️ Array Ordenado Automaticamente
            </p>
            <p className="text-sm text-blue-700">
              A busca binária requer que o array esteja ordenado. Os valores são
              automaticamente ordenados em ordem crescente.
            </p>
          </div>
        </div>
      </div>

      {/* Seção de Valor Alvo */}
      <div className="mb-8 p-6 bg-linear-to-r from-blue-50 to-cyan-50 rounded-lg">
        <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-3">
          <Target className="text-blue-600" size={24} />
          Valor a ser buscado:
        </label>
        <input
          type="number"
          value={targetValue}
          onChange={(e) => handleTargetChange(e.target.value)}
          className="w-full px-4 py-3 text-xl font-bold border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-200"
          placeholder="Digite o valor alvo"
        />
      </div>

      {/* Seção do Array */}
      <div className="mb-6">
        <label className="block text-lg font-semibold text-gray-700 mb-3 text-center">
          Crie seu Array (máximo 20 elementos):
        </label>
        <div className="flex gap-2 mb-4 justify-center">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="px-1 sm:px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all 2xl:text-lg text-sm"
            placeholder="Digite um número"
          />
          <div className="grid col-span-2 gap-2 2xl:grid-cols-2 grid-cols-1 justify-end">
            <button
              onClick={handleAddValue}
              disabled={arrayValues.length >= 20}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              <Plus size={20} />{" "}
              <span className="hidden sm:inline">Adicionar</span>
            </button>
            <button
              onClick={handleRandomArray}
              className="items-center justify-center flex gap-2 px-6 py-3 bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <Shuffle size={20} />{" "}
              <span className="hidden sm:inline">Aleatório</span>
            </button>
          </div>
        </div>

        {/* Array Atual */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">
            Array atual ({arrayValues.length} elementos - ordenado):
          </h3>
          <div className="flex flex-wrap gap-2">
            {arrayValues.map((value, index) => (
              <div
                key={index}
                className="group relative flex items-center gap-2 px-4 py-2 bg-linear-to-r from-blue-500 to-cyan-600 text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-all"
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
                Array vazio. Adicione alguns números!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Dicas */}
      <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded">
        <p className="text-sm text-cyan-800">
          <strong>💡 Dica:</strong> A busca binária divide o array ao meio a
          cada iteração, tornando-a muito mais rápida que a busca linear para
          arrays grandes!
        </p>
      </div>
    </div>
  );
}
