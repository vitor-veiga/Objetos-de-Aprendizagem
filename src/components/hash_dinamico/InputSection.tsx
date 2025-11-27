import { useState, useEffect } from "react";
import { Plus, Trash2, Hash, Key, TrendingUp } from "lucide-react";

interface InputSectionProps {
  onHashTableChange: (table: (string | null)[]) => void;
  tableSize: number;
  onRehash: (newSize: number) => void;
  rehashHistory: number[];
}

export default function InputSection({
  onHashTableChange,
  tableSize,
  onRehash,
  rehashHistory,
}: InputSectionProps) {
  const [inputKey, setInputKey] = useState<string>("");
  const [hashTable, setHashTable] = useState<(string | null)[]>(
    Array(tableSize).fill(null)
  );
  const [autoRehash, setAutoRehash] = useState<boolean>(true);
  const [loadFactorThreshold, setLoadFactorThreshold] = useState<number>(0.75);
  const [isRehashing, setIsRehashing] = useState<boolean>(false);
  const [rehashCount, setRehashCount] = useState<number>(0);

  // Função hash simples: soma dos códigos ASCII % tableSize
  const hashFunction = (key: string, size: number): number => {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash += key.charCodeAt(i);
    }
    return hash % size;
  };

  // Encontra o próximo número primo
  const nextPrime = (n: number): number => {
    const isPrime = (num: number): boolean => {
      if (num < 2) return false;
      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
      }
      return true;
    };

    let candidate = n + 1;
    while (!isPrime(candidate)) {
      candidate++;
    }
    return candidate;
  };

  // Rehashing: cria nova tabela e reinsere elementos
  const rehashTable = async (newSize: number) => {
    setIsRehashing(true);

    // Salva elementos atuais
    const oldElements = hashTable.filter((item) => item !== null);

    // Cria nova tabela
    const newTable: (string | null)[] = Array(newSize).fill(null);

    // Reinsere cada elemento
    for (const key of oldElements) {
      if (key !== null) {
        const hash = hashFunction(key, newSize);
        let inserted = false;

        // Sondagem linear na nova tabela
        for (let i = 0; i < newSize; i++) {
          const index = (hash + i) % newSize;
          if (newTable[index] === null) {
            newTable[index] = key;
            inserted = true;
            break;
          }
        }

        if (!inserted) {
          console.error("Erro ao reinserir elemento durante rehash");
        }
      }

      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    setHashTable(newTable);
    onHashTableChange(newTable);
    setIsRehashing(false);
    setRehashCount(rehashCount + 1);
  };

  // Atualiza a tabela quando o tamanho muda
  useEffect(() => {
    if (hashTable.length !== tableSize) {
      rehashTable(tableSize);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tableSize]);

  const handleAddKey = async () => {
    if (!inputKey.trim()) return;

    // Verifica se a chave já existe
    if (hashTable.includes(inputKey)) {
      alert("Chave já existe na tabela!");
      return;
    }

    const hash = hashFunction(inputKey, tableSize);
    const newTable = [...hashTable];
    let inserted = false;

    // Tenta inserir usando sondagem linear
    for (let i = 0; i < tableSize; i++) {
      const index = (hash + i) % tableSize;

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

    // Verifica se precisa fazer rehash
    const newLoadFactor = (getTotalElements(newTable) + 1) / tableSize;
    if (autoRehash && newLoadFactor >= loadFactorThreshold) {
      const newSize = nextPrime(tableSize * 2);
      alert(
        `Fator de carga atingiu ${newLoadFactor.toFixed(
          2
        )}! Fazendo rehash para tamanho ${newSize}...`
      );
      onRehash(newSize);
    }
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

  const handleManualRehash = () => {
    const newSize = nextPrime(tableSize * 2);
    onRehash(newSize);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddKey();
    }
  };

  const getTotalElements = (table = hashTable) => {
    return table.filter((item) => item !== null).length;
  };

  const getLoadFactor = () => {
    return (getTotalElements() / tableSize).toFixed(2);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-2xl mb-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Insira Chaves na Tabela Hash Dinâmica
      </h2>

      {/* Informações da Tabela */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-indigo-100 p-4 rounded-lg text-center">
          <p className="text-sm text-indigo-800 font-semibold mb-1">
            Tamanho Atual
          </p>
          <p className="text-3xl font-bold text-indigo-600">{tableSize}</p>
        </div>
        <div className="bg-purple-100 p-4 rounded-lg text-center">
          <p className="text-sm text-purple-800 font-semibold mb-1">
            Elementos
          </p>
          <p className="text-3xl font-bold text-purple-600">
            {getTotalElements()}
          </p>
        </div>
        <div className="bg-violet-100 p-4 rounded-lg text-center">
          <p className="text-sm text-violet-800 font-semibold mb-1">
            Fator de Carga (α)
          </p>
          <p
            className={`text-3xl font-bold ${
              parseFloat(getLoadFactor()) >= loadFactorThreshold
                ? "text-red-600"
                : "text-violet-600"
            }`}
          >
            {getLoadFactor()}
          </p>
        </div>
        <div className="bg-indigo-200 p-4 rounded-lg text-center">
          <p className="text-sm text-indigo-900 font-semibold mb-1">Rehashes</p>
          <p className="text-3xl font-bold text-indigo-800">{rehashCount}</p>
        </div>
      </div>

      {/* Histórico de Rehash */}
      {rehashHistory.length > 1 && (
        <div className="mb-6 p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-lg">
          <div className="flex items-start gap-3">
            <TrendingUp className="text-indigo-600 shrink-0 mt-1" size={24} />
            <div className="flex-1">
              <p className="text-indigo-800 font-semibold mb-2">
                📊 Histórico de Crescimento
              </p>
              <div className="flex flex-wrap gap-2">
                {rehashHistory.map((size, index) => (
                  <span
                    key={index}
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      index === rehashHistory.length - 1
                        ? "bg-indigo-500 text-white"
                        : "bg-indigo-200 text-indigo-700"
                    }`}
                  >
                    {size}
                    {index < rehashHistory.length - 1 && " →"}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Configurações de Rehash */}
      <div className="mb-6 p-4 bg-purple-50 border-l-4 border-purple-500 rounded-lg">
        <div className="flex items-start gap-3 mb-3">
          <Hash className="text-purple-600 shrink-0 mt-1" size={24} />
          <div className="flex-1">
            <p className="text-purple-800 font-semibold mb-3">
              ⚙️ Configurações de Rehashing
            </p>
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoRehash}
                  onChange={(e) => setAutoRehash(e.target.checked)}
                  className="w-4 h-4 text-purple-600"
                />
                <span className="text-sm text-purple-700 font-medium">
                  Rehash automático ao atingir fator de carga
                </span>
              </label>
              <div className="flex items-center gap-3">
                <label className="text-sm text-purple-700 font-medium">
                  Limite de α:
                </label>
                <input
                  type="number"
                  min="0.5"
                  max="0.95"
                  step="0.05"
                  value={loadFactorThreshold}
                  onChange={(e) =>
                    setLoadFactorThreshold(parseFloat(e.target.value))
                  }
                  className="px-3 py-1 border-2 border-purple-300 rounded-lg w-20"
                />
                <span className="text-sm text-purple-600">
                  (Recomendado: 0.75)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Input de Chave */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 mb-3">
          <Key className="text-indigo-600" size={24} />
          Adicionar Nova Chave:
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isRehashing}
            className="flex-1 px-1 sm:px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all disabled:bg-gray-100"
            placeholder="Digite uma chave (ex: nome, cidade, etc)"
          />
          <div className="grid col-span-2 gap-2 2xl:grid-cols-3 grid-cols-1 justify-end">
            <button
              onClick={handleAddKey}
              disabled={!inputKey.trim() || isRehashing}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              <Plus size={20} />{" "}
              <span className="hidden sm:inline">Adicionar</span>
            </button>
            <button
              onClick={handleManualRehash}
              disabled={isRehashing}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              <TrendingUp size={20} />{" "}
              <span className="hidden sm:inline">Rehash</span>
            </button>
            <button
              onClick={handleClear}
              disabled={getTotalElements() === 0 || isRehashing}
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
        {isRehashing && (
          <div className="text-center py-4 text-indigo-600 font-semibold animate-pulse">
            🔄 Fazendo rehash da tabela...
          </div>
        )}
        {getTotalElements() === 0 && !isRehashing ? (
          <p className="text-gray-400 italic text-center py-4">
            Tabela vazia. Adicione chaves e veja o rehash automático em ação!
          </p>
        ) : (
          <div className="space-y-2">
            {hashTable.map((key, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-3 bg-white rounded-lg border border-gray-200"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-indigo-500 text-white font-bold rounded-lg shrink-0">
                  {index}
                </div>
                <div className="flex-1">
                  {key !== null ? (
                    <div className="group relative inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-indigo-400 to-purple-500 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all">
                      <span>{key}</span>
                      <button
                        onClick={() => handleRemoveKey(index)}
                        disabled={isRehashing}
                        className="opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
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
      <div className="mt-6 bg-violet-50 border-l-4 border-violet-500 p-4 rounded">
        <p className="text-sm text-violet-800">
          <strong>💡 Dica:</strong> Adicione chaves até ver o rehash automático
          em ação! Quando α {">"} {loadFactorThreshold}, a tabela crescerá
          automaticamente para o próximo número primo. Isso mantém a eficiência
          O(1) mesmo com muitos elementos!
        </p>
      </div>
    </div>
  );
}
