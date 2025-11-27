import { useState } from "react";
import { Plus, Trash2, Hash, Key } from "lucide-react";

interface InputSectionProps {
  onHashTableChange: (table: Map<number, string[]>) => void;
  tableSize: number;
}

export default function InputSection({
  onHashTableChange,
  tableSize,
}: InputSectionProps) {
  const [inputKey, setInputKey] = useState<string>("");
  const [hashTable, setHashTable] = useState<Map<number, string[]>>(new Map());

  // Função hash simples: soma dos códigos ASCII % tableSize
  const hashFunction = (key: string): number => {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash += key.charCodeAt(i);
    }
    return hash % tableSize;
  };

  const handleAddKey = () => {
    if (!inputKey.trim()) return;

    const index = hashFunction(inputKey);
    const newTable = new Map(hashTable);

    if (newTable.has(index)) {
      const currentList = newTable.get(index)!;
      if (!currentList.includes(inputKey)) {
        newTable.set(index, [...currentList, inputKey]);
      }
    } else {
      newTable.set(index, [inputKey]);
    }

    setHashTable(newTable);
    onHashTableChange(newTable);
    setInputKey("");
  };

  const handleRemoveKey = (index: number, key: string) => {
    const newTable = new Map(hashTable);
    const currentList = newTable.get(index);

    if (currentList) {
      const updatedList = currentList.filter((k) => k !== key);
      if (updatedList.length === 0) {
        newTable.delete(index);
      } else {
        newTable.set(index, updatedList);
      }
    }

    setHashTable(newTable);
    onHashTableChange(newTable);
  };

  const handleClear = () => {
    setHashTable(new Map());
    onHashTableChange(new Map());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddKey();
    }
  };

  const getTotalElements = () => {
    let total = 0;
    hashTable.forEach((list) => {
      total += list.length;
    });
    return total;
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
        <div className="bg-green-100 p-4 rounded-lg text-center">
          <p className="text-sm text-green-800 font-semibold mb-1">
            Tamanho da Tabela
          </p>
          <p className="text-3xl font-bold text-green-600">{tableSize}</p>
        </div>
        <div className="bg-emerald-100 p-4 rounded-lg text-center">
          <p className="text-sm text-emerald-800 font-semibold mb-1">
            Total de Elementos
          </p>
          <p className="text-3xl font-bold text-emerald-600">
            {getTotalElements()}
          </p>
        </div>
        <div className="bg-teal-100 p-4 rounded-lg text-center">
          <p className="text-sm text-teal-800 font-semibold mb-1">
            Fator de Carga (α)
          </p>
          <p className="text-3xl font-bold text-teal-600">{getLoadFactor()}</p>
        </div>
      </div>

      {/* Função Hash */}
      <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
        <div className="flex items-start gap-3">
          <Hash className="text-green-600 shrink-0 mt-1" size={24} />
          <div>
            <p className="text-green-800 font-semibold mb-1">
              📐 Função Hash Utilizada
            </p>
            <p className="text-sm text-green-700 font-mono">
              hash(key) = (soma dos códigos ASCII da chave) % {tableSize}
            </p>
          </div>
        </div>
      </div>

      {/* Input de Chave */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-3">
          <Key className="text-green-600" size={24} />
          Adicionar Nova Chave:
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 px-1 sm:px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-green-200 focus:border-green-500 transition-all"
            placeholder="Digite uma chave (ex: nome, cidade, etc)"
          />
          <div className="grid col-span-2 gap-2 2xl:grid-cols-2 grid-cols-1 justify-end">
            <button
              onClick={handleAddKey}
              disabled={!inputKey.trim()}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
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
            Tabela vazia. Adicione algumas chaves para ver o encadeamento em
            ação!
          </p>
        ) : (
          <div className="space-y-2">
            {Array.from({ length: tableSize }, (_, i) => i).map((index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-3 bg-white rounded-lg border border-gray-200"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-green-500 text-white font-bold rounded-lg shrink-0">
                  {index}
                </div>
                <div className="flex-1 flex flex-wrap gap-2">
                  {hashTable.has(index) ? (
                    hashTable.get(index)!.map((key, keyIndex) => (
                      <div
                        key={keyIndex}
                        className="group relative flex items-center gap-2 px-4 py-2 bg-linear-to-r from-green-400 to-emerald-500 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
                      >
                        <span>{key}</span>
                        <button
                          onClick={() => handleRemoveKey(index, key)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2
                            size={16}
                            className="text-red-200 hover:text-red-300"
                          />
                        </button>
                        {keyIndex < hashTable.get(index)!.length - 1 && (
                          <span className="text-white ml-2">→</span>
                        )}
                      </div>
                    ))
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
      <div className="mt-6 bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded">
        <p className="text-sm text-emerald-800">
          <strong>💡 Dica:</strong> Tente adicionar chaves que resultem no mesmo
          hash para ver como o encadeamento resolve colisões! Exemplo: "abc",
          "bca", "cab" têm o mesmo hash.
        </p>
      </div>
    </div>
  );
}
