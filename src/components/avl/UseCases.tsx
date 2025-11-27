import { Database, FileText, Network, Search, Users } from "lucide-react";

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
    title: "Bancos de Dados",
    description:
      "Índices de banco de dados usam árvores AVL para manter buscas rápidas com inserções e remoções frequentes.",
    example:
      "const db = new AVLTree();\ndb.insert(userId, userData);\n// O(log n) garantido para busca\n// Balanceamento automático",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: <FileText size={40} />,
    title: "Sistemas de Arquivos",
    description:
      "Gerenciamento de diretórios e arquivos onde precisamos de buscas e atualizações eficientes.",
    example:
      "const fs = new AVLTree();\nfs.insert(path, fileMetadata);\nconst file = fs.search('/docs/readme.md');\n// Balanceado após operações",
    color: "from-teal-500 to-teal-600",
  },
  {
    icon: <Network size={40} />,
    title: "Roteamento de Redes",
    description:
      "Tabelas de roteamento que precisam de inserções e buscas rápidas com dados dinâmicos.",
    example:
      "const routeTable = new AVLTree();\nrouteTable.insert(ipRange, gateway);\nconst route = routeTable.findBestMatch(ip);",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: <Search size={40} />,
    title: "Autocompletar",
    description:
      "Sistemas de sugestões que precisam de buscas rápidas em dicionários dinâmicos.",
    example:
      "const autocomplete = new AVLTree();\nautocomplete.insert('javascript');\nconst suggestions = autocomplete.search('java');\n// Busca por prefixo eficiente",
    color: "from-lime-500 to-lime-600",
  },
  {
    icon: <Users size={40} />,
    title: "Gerenciamento de Prioridades",
    description:
      "Sistemas de filas de prioridade onde elementos são frequentemente adicionados e removidos.",
    example:
      "const queue = new AVLTree();\nqueue.insert(priority, task);\nconst next = queue.findMin();\n// Mantém ordem e balanceamento",
    color: "from-green-500 to-green-600",
  },
];

export default function UseCases() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Casos de Uso de Árvores AVL
        </h2>
        <p className="text-xl text-gray-600">
          Aplicações onde o balanceamento automático é essencial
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
                <strong>O(log n) garantido:</strong> Todas as operações têm
                complexidade logarítmica
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Auto-balanceamento:</strong> Mantém altura balanceada
                automaticamente
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Buscas rápidas:</strong> Ideal para operações de leitura
                frequentes
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Previsível:</strong> Performance consistente em qualquer
                cenário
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
                <strong>Rotações custosas:</strong> Inserções podem exigir
                múltiplas rotações
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Overhead de memória:</strong> Armazena altura em cada nó
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Implementação complexa:</strong> Mais difícil de
                implementar corretamente
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Balanceamento rígido:</strong> Pode ser excessivo para
                alguns casos
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-2xl p-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          📊 Performance das Árvores AVL
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-emerald-500 to-teal-500 text-white">
                <th className="p-4 text-left">Operação</th>
                <th className="p-4 text-center">Melhor Caso</th>
                <th className="p-4 text-center">Caso Médio</th>
                <th className="p-4 text-center">Pior Caso</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b bg-emerald-50">
                <td className="p-4 font-semibold">Busca</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b bg-teal-50">
                <td className="p-4 font-semibold">Inserção</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b bg-cyan-50">
                <td className="p-4 font-semibold">Remoção</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="bg-lime-50">
                <td className="p-4 font-semibold">Espaço</td>
                <td className="p-4 text-center">O(n)</td>
                <td className="p-4 text-center">O(n)</td>
                <td className="p-4 text-center">O(n)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 bg-linear-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-emerald-800 mb-3">
          💡 Quando usar Árvores AVL?
        </h4>
        <div className="text-gray-700 space-y-2">
          <p>
            ✓ <strong>Buscas frequentes:</strong> Quando a leitura é mais comum
            que inserção
          </p>
          <p>
            ✓ <strong>Garantias de tempo:</strong> Quando precisa de O(log n)
            garantido
          </p>
          <p>
            ✓ <strong>Dados dinâmicos:</strong> Com inserções e remoções
            balanceadas
          </p>
          <p>
            ✓ <strong>Bancos de dados:</strong> Para índices de alta performance
          </p>
          <p>
            ✓ <strong>Sistemas críticos:</strong> Onde previsibilidade é
            essencial
          </p>
        </div>
      </div>
    </div>
  );
}
