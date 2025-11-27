import { useState } from "react";
import { Plus, Trash2, Hash, Key } from "lucide-react";

interface InputSectionProps {
  onHashTableChange: (table: (string | null)[]) => void;
  tableSize: number;
}

export default function InputSection({
  onHashTableChange,
  tableSize,
}: InputSectionProps) {
  const [inputKey, setInputKey] = useState<string>("");
  const [hashTable, setHashTable] = useState<(string | null)[]>(
    Array(tableSize).fill(null)
  );
  const [probingMethod, setProbingMethod] = useState<"linear" | "quadratic">(
    "linear"
  );

  // Função hash simples: soma dos códigos ASCII % tableSize
  const hashFunction = (key: string): number => {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash += key.charCodeAt(i);
    }
    return hash % tableSize;
  };

  // Sondagem linear: (hash + i) % tableSize
  const linearProbe = (hash: number, i: number): number => {
    return (hash + i) % tableSize;
  };

  // Sondagem quadrática: (hash + i²) % tableSize
  const quadraticProbe = (hash: number, i: number): number => {
    return (hash + i * i) % tableSize;
  };

  const handleAddKey = () => {
    if (!inputKey.trim()) return;

    // Verifica se a chave já existe
    if (hashTable.includes(inputKey)) {
      alert("Chave já existe na tabela!");
      return;
    }

    const hash = hashFunction(inputKey);
    const newTable = [...hashTable];
    let inserted = false;

    // Tenta inserir usando sondagem
    for (let i = 0; i < tableSize; i++) {
      const index =
        probingMethod === "linear"
          ? linearProbe(hash, i)
          : quadraticProbe(hash, i);

      if (newTable[index] === null) {
        newTable[index] = inputKey;
        inserted = true;
        break;
      }
    }

    if (!inserted) {
      alert("Tabela cheia! Não é possível inserir mais elementos.");
      return;
    }

    setHashTable(newTable);
    onHashTableChange(newTable);
    setInputKey("");
  };

  const handleRemoveKey = (index: number) => {
    const newTable = [...hashTable];
    newTable[index] = null;
    setHashTable(newTable);
    onHashTableChange(newTable);
  };

  const handleClear = () => {
    const emptyTable = Array(tableSize).fill(null);
    setHashTable(emptyTable);
    onHashTableChange(emptyTable);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddKey();
    }
  };

  const getTotalElements = () => {
    return hashTable.filter((item) => item !== null).length;
  };

  const getLoadFactor = () => {
    return (getTotalElements() / tableSize).toFixed(2);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-2xl mb-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Insira Chaves na Tabela Hash
      </h2>

      {/* Informações da Tabela */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-orange-100 p-4 rounded-lg text-center">
          <p className="text-sm text-orange-800 font-semibold mb-1">
            Tamanho da Tabela
          </p>
          <p className="text-3xl font-bold text-orange-600">{tableSize}</p>
        </div>
        <div className="bg-amber-100 p-4 rounded-lg text-center">
          <p className="text-sm text-amber-800 font-semibold mb-1">
            Total de Elementos
          </p>
          <p className="text-3xl font-bold text-amber-600">
            {getTotalElements()}
          </p>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg text-center">
          <p className="text-sm text-yellow-800 font-semibold mb-1">
            Fator de Carga (α)
          </p>
          <p className="text-3xl font-bold text-yellow-600">
            {getLoadFactor()}
          </p>
        </div>
      </div>

      {/* Método de Sondagem */}
      <div className="mb-6 p-4 bg-orange-50 border-l-4 border-orange-500 rounded-lg">
        <div className="flex items-start gap-3 mb-3">
          <Hash className="text-orange-600 shrink-0 mt-1" size={24} />
          <div className="flex-1">
            <p className="text-orange-800 font-semibold mb-2">
              🔍 Método de Sondagem
            </p>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="probing"
                  value="linear"
                  checked={probingMethod === "linear"}
                  onChange={() => setProbingMethod("linear")}
                  className="w-4 h-4 text-orange-600"
                />
                <span className="text-sm text-orange-700 font-medium">
                  Sondagem Linear: (h + i) % m
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="probing"
                  value="quadratic"
                  checked={probingMethod === "quadratic"}
                  onChange={() => setProbingMethod("quadratic")}
                  className="w-4 h-4 text-orange-600"
                />
                <span className="text-sm text-orange-700 font-medium">
                  Sondagem Quadrática: (h + i²) % m
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Input de Chave */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-3">
          <Key className="text-orange-600" size={24} />
          Adicionar Nova Chave:
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 px-1 sm:px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition-all"
            placeholder="Digite uma chave (ex: nome, cidade, etc)"
          />
          <div className="grid col-span-2 gap-2 2xl:grid-cols-2 grid-cols-1 justify-end">
            <button
              onClick={handleAddKey}
              disabled={!inputKey.trim()}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              <Plus size={20} />{" "}
              <span className="hidden sm:inline">Adicionar</span>
            </button>
            <button
              onClick={handleClear}
              disabled={getTotalElements() === 0}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              <Trash2 size={20} />{" "}
              <span className="hidden sm:inline">Limpar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabela Hash Atual */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-gray-600 mb-3">
          Tabela Hash Atual:
        </h3>
        {getTotalElements() === 0 ? (
          <p className="text-gray-400 italic text-center py-4">
            Tabela vazia. Adicione algumas chaves para ver o endereçamento
            aberto em ação!
          </p>
        ) : (
          <div className="space-y-2">
            {hashTable.map((key, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-3 bg-white rounded-lg border border-gray-200"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-orange-500 text-white font-bold rounded-lg shrink-0">
                  {index}
                </div>
                <div className="flex-1">
                  {key !== null ? (
                    <div className="group relative inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-orange-400 to-amber-500 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all">
                      <span>{key}</span>
                      <button
                        onClick={() => handleRemoveKey(index)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2
                          size={16}
                          className="text-red-200 hover:text-red-300"
                        />
                      </button>
                    </div>
                  ) : (
                    <span className="text-gray-400 italic">vazio</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dicas */}
      <div className="mt-6 bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
        <p className="text-sm text-amber-800">
          <strong>💡 Dica:</strong> Tente adicionar chaves até a tabela ficar
          cheia para ver como a sondagem busca posições vazias. O fator de carga
          ideal é α ≤ 0.7 para manter boa performance!
        </p>
      </div>
    </div>
  );
}
