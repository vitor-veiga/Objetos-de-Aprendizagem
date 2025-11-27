import { Database, Layers, Lock, Network, Zap } from "lucide-react";

interface UseCase {
  icon: React.ReactNode;
  title: string;
  description: string;
  example: string;
  color: string;
}

const useCases: UseCase[] = [
  {
    icon: <Database size={40} />,
    title: "Redis (Sorted Sets)",
    description:
      "Redis usa Skip Lists para implementar Sorted Sets, permitindo operações de range queries eficientes.",
    example:
      '// Redis Sorted Set internamente\nZADD leaderboard 100 "player1"\nZADD leaderboard 250 "player2"\nZRANGE leaderboard 0 10\n// Skip List para O(log n)',
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: <Layers size={40} />,
    title: "LevelDB / RocksDB",
    description:
      "MemTables em LevelDB usam Skip Lists para inserções rápidas em memória antes de flush para disco.",
    example:
      "const memTable = new SkipList();\nmemTable.insert(key, value);\n// Inserção O(log n) em memória\n// Flush para SSTable quando cheio",
    color: "from-yellow-500 to-yellow-600",
  },
  {
    icon: <Lock size={40} />,
    title: "Estruturas Lock-Free",
    description:
      "Skip Lists são ideais para implementações concorrentes lock-free em sistemas multi-thread.",
    example:
      "class LockFreeSkipList {\n  insert(key, value) {\n    // CAS operations\n    // Sem locks globais\n  }\n}\n// Paralelização eficiente",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <Network size={40} />,
    title: "Sistemas Distribuídos",
    description:
      "Índices distribuídos usam Skip Lists para navegação eficiente entre nós do cluster.",
    example:
      "const index = new DistributedSkipList();\nindex.insert(userId, nodeId);\nconst node = index.findNode(userId);\n// Roteamento O(log n)",
    color: "from-amber-400 to-yellow-500",
  },
  {
    icon: <Zap size={40} />,
    title: "Caches de Alto Desempenho",
    description:
      "Sistemas de cache usam Skip Lists para manter dados ordenados com inserções/remoções rápidas.",
    example:
      "const cache = new SkipListCache();\ncache.put(timestamp, data);\nconst recent = cache.getRange(start, end);\n// Eviction baseada em tempo",
    color: "from-yellow-600 to-orange-600",
  },
];

export default function UseCases() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Casos de Uso de Skip Lists
        </h2>
        <p className="text-xl text-gray-600">
          Aplicações onde simplicidade e paralelização são essenciais
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {useCases.map((useCase, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all hover:scale-105 hover:shadow-3xl"
          >
            <div className={`bg-linear-to-r ${useCase.color} text-white p-6`}>
              <div className="flex items-center gap-4 mb-3">
                {useCase.icon}
                <h3 className="text-2xl font-bold">{useCase.title}</h3>
              </div>
              <p className="text-white text-opacity-90">
                {useCase.description}
              </p>
            </div>

            <div className="p-6">
              <h4 className="text-sm font-semibold text-gray-600 mb-3">
                Exemplo de Código:
              </h4>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                <code>{useCase.example}</code>
              </pre>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-green-800 mb-4">
            ✅ Vantagens
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Implementação simples:</strong> Muito mais fácil que
                árvores balanceadas
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Concorrência:</strong> Ideal para implementações
                lock-free
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Performance:</strong> O(log n) esperado em todas
                operações
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Flexibilidade:</strong> Fácil adicionar novas operações
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Usado na indústria:</strong> Redis, LevelDB, RocksDB
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-orange-50 border-2 border-orange-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-orange-800 mb-4">
            ⚠️ Desvantagens
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Probabilístico:</strong> Performance não é garantida
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Memória extra:</strong> Múltiplos ponteiros por nó
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Cache locality:</strong> Menos eficiente que arrays
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Não determinístico:</strong> Estrutura varia por
                aleatoriedade
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Pior caso:</strong> Pode degradar para O(n) com má sorte
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-2xl p-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          📊 Performance das Skip Lists
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-amber-500 to-yellow-500 text-white">
                <th className="p-4 text-left">Operação</th>
                <th className="p-4 text-center">Caso Médio</th>
                <th className="p-4 text-center">Pior Caso</th>
                <th className="p-4 text-center">Espaço</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b bg-amber-50">
                <td className="p-4 font-semibold">Busca</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center bg-yellow-50">O(n)</td>
                <td className="p-4 text-center">-</td>
              </tr>
              <tr className="border-b bg-yellow-50">
                <td className="p-4 font-semibold">Inserção</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center bg-orange-50">O(n)</td>
                <td className="p-4 text-center">-</td>
              </tr>
              <tr className="border-b bg-orange-50">
                <td className="p-4 font-semibold">Remoção</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center bg-red-50">O(n)</td>
                <td className="p-4 text-center">-</td>
              </tr>
              <tr className="bg-amber-100">
                <td className="p-4 font-semibold">Espaço Total</td>
                <td className="p-4 text-center">O(n)</td>
                <td className="p-4 text-center">O(n log n)</td>
                <td className="p-4 text-center">~2n ponteiros</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm text-gray-500 mt-4 text-center">
          * Com p=0.5, o número esperado de níveis é log₂(n) e cada nó tem em
          média 2 ponteiros.
        </p>
      </div>

      <div className="mt-8 bg-linear-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-amber-800 mb-3">
          💡 Quando usar Skip Lists?
        </h4>
        <div className="text-gray-700 space-y-2">
          <p>
            ✓ <strong>Sistemas concorrentes:</strong> Implementações lock-free
            são simples
          </p>
          <p>
            ✓ <strong>Simplicidade de código:</strong> Manutenção mais fácil que
            árvores
          </p>
          <p>
            ✓ <strong>Inserções frequentes:</strong> Mais rápido que AVL em
            escritas
          </p>
          <p>
            ✓ <strong>Bancos em memória:</strong> Redis e LevelDB são exemplos
            reais
          </p>
          <p>
            ✓ <strong>Range queries:</strong> Varreduras ordenadas eficientes
          </p>
        </div>
      </div>
    </div>
  );
}
