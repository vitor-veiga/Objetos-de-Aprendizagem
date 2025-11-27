import { Database, HardDrive, Layers, Server, FileSearch } from "lucide-react";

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
    title: "MySQL InnoDB",
    description:
      "O MySQL usa árvores B+ para índices. Cada página de disco armazena múltiplas chaves, e as folhas são ligadas para varreduras eficientes.",
    example:
      "CREATE INDEX idx_age ON users(age);\n-- Internamente usa B+ tree\nSELECT * FROM users \nWHERE age BETWEEN 20 AND 30;\n-- Percorre folhas ligadas",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    icon: <HardDrive size={40} />,
    title: "Sistemas de Arquivos",
    description:
      "Ext4, NTFS e outros sistemas de arquivos usam árvores B para organizar diretórios e metadados, otimizando buscas e listagens.",
    example:
      "// Estrutura de diretório em Ext4\nconst filesystem = new BTree();\nfilesystem.insert(inode, metadata);\n// Cada nó contém múltiplos inodes\n// Reduz acessos ao disco",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: <Server size={40} />,
    title: "PostgreSQL",
    description:
      "PostgreSQL implementa B-trees para índices padrão. Cada página tem 8KB e armazena centenas de chaves, minimizando leituras de disco.",
    example:
      "CREATE INDEX idx_email \nON customers USING btree(email);\n-- Ordem alta (~100-200)\n-- 3-4 níveis para milhões de registros",
    color: "from-violet-500 to-violet-600",
  },
  {
    icon: <Layers size={40} />,
    title: "SSDs e Flash Storage",
    description:
      "Flash Translation Layer (FTL) em SSDs usa B-trees para mapear blocos lógicos para físicos, otimizando wear leveling.",
    example:
      "const ftl = new BTree();\n// Mapeia LBA -> PBA\nftl.insert(logicalBlock, physicalBlock);\n// Busca rápida: O(log n)\n// Altura baixa: poucos acessos",
    color: "from-fuchsia-500 to-fuchsia-600",
  },
  {
    icon: <FileSearch size={40} />,
    title: "MongoDB (WiredTiger)",
    description:
      "MongoDB usa B-trees no WiredTiger storage engine para armazenar documentos e índices, suportando grandes volumes de dados.",
    example:
      "db.users.createIndex({ email: 1 })\n// B-tree index\ndb.users.find({\n  age: { $gte: 20, $lte: 30 }\n})\n// Eficiente com B-tree",
    color: "from-pink-500 to-pink-600",
  },
];

export default function UseCases() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Casos de Uso de Árvores B e B+
        </h2>
        <p className="text-xl text-gray-600">
          Aplicações em sistemas de armazenamento e bancos de dados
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
        <div className="bg-indigo-50 border-2 border-indigo-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-indigo-800 mb-4">
            ✅ Vantagens
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-indigo-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Poucos acessos ao disco:</strong> Altura reduzida
                significa menos I/O
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-indigo-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Ordem alta:</strong> Centenas de chaves por nó,
                otimizado para páginas de disco
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-indigo-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Balanceamento garantido:</strong> Todas as folhas no
                mesmo nível
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-indigo-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Range queries (B+):</strong> Folhas ligadas permitem
                varreduras eficientes
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-indigo-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Cache-friendly:</strong> Menos nós para carregar em
                memória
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
                <strong>Complexidade:</strong> Implementação é mais complexa que
                AVL
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Overhead de espaço:</strong> Nós parcialmente cheios
                desperdiçam espaço
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Splits custosos:</strong> Divisão de nós pode propagar
                até a raiz
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Escolha de ordem:</strong> Ordem muito alta ou baixa
                prejudica performance
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Não ideal para RAM:</strong> Árvores binárias são
                melhores para memória
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-2xl p-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          📊 Performance das Árvores B/B+
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-indigo-500 to-purple-500 text-white">
                <th className="p-4 text-left">Operação</th>
                <th className="p-4 text-center">Melhor Caso</th>
                <th className="p-4 text-center">Caso Médio</th>
                <th className="p-4 text-center">Pior Caso</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b bg-indigo-50">
                <td className="p-4 font-semibold">Busca</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b bg-purple-50">
                <td className="p-4 font-semibold">Inserção</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b bg-violet-50">
                <td className="p-4 font-semibold">Remoção</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b bg-fuchsia-50">
                <td className="p-4 font-semibold">Range Query (B+)</td>
                <td className="p-4 text-center">O(log n + k)</td>
                <td className="p-4 text-center">O(log n + k)</td>
                <td className="p-4 text-center">O(log n + k)</td>
              </tr>
              <tr className="bg-pink-50">
                <td className="p-4 font-semibold">Espaço</td>
                <td className="p-4 text-center">O(n)</td>
                <td className="p-4 text-center">O(n)</td>
                <td className="p-4 text-center">O(n)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-600 mt-4 text-center">
          * k = número de elementos retornados em range query
        </p>
      </div>

      <div className="mt-8 bg-linear-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-indigo-800 mb-3">
          💡 Quando usar Árvores B/B+?
        </h4>
        <div className="text-gray-700 space-y-2">
          <p>
            ✓ <strong>Bancos de dados:</strong> Índices para milhões/bilhões de
            registros
          </p>
          <p>
            ✓ <strong>Sistemas de arquivos:</strong> Organização de diretórios e
            inodes
          </p>
          <p>
            ✓ <strong>Armazenamento em disco:</strong> Quando I/O é o gargalo
          </p>
          <p>
            ✓ <strong>Range queries:</strong> SELECT WHERE col BETWEEN x AND y
            (B+)
          </p>
          <p>
            ✓ <strong>Grandes volumes:</strong> Dados que não cabem em memória
            RAM
          </p>
          <p>
            ✓ <strong>Varreduras sequenciais:</strong> Iterar sobre intervalos
            (B+)
          </p>
        </div>
      </div>
    </div>
  );
}
