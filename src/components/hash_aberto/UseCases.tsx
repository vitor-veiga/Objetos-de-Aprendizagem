import { Cpu, Database, Zap, HardDrive, Layers } from "lucide-react";

interface UseCase {
  icon: React.ReactNode;
  title: string;
  description: string;
  example: string;
  color: string;
}

const useCases: UseCase[] = [
  {
    icon: <Cpu size={40} />,
    title: "Caches de CPU",
    description:
      "Caches L1/L2/L3 usam endereçamento aberto para mapear endereços de memória, aproveitando localidade espacial.",
    example:
      "// Cache de CPU\nconst cache = new Array(256);\nfunction lookup(addr) {\n  let index = addr % 256;\n  for (let i = 0; i < 256; i++) {\n    let pos = (index + i) % 256;\n    if (cache[pos] === addr)\n      return cache[pos];\n  }\n}",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <Database size={40} />,
    title: "Python Dictionaries",
    description:
      "O dict do Python usa endereçamento aberto com sondagem de hash duplo para alta performance.",
    example:
      "# Python usa hash aberto\ndict = {}\ndict['key1'] = 'value1'\ndict['key2'] = 'value2'\n# Sondagem interna!\nprint(dict['key1'])",
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: <Zap size={40} />,
    title: "Compiladores JIT",
    description:
      "Compiladores Just-In-Time usam hash aberto para lookup rápido de métodos e símbolos.",
    example:
      "const jitCache = new Array(1024);\nfunction compileMethod(name) {\n  let hash = hashCode(name);\n  let index = hash % 1024;\n  // Sondagem linear\n  while (jitCache[index])\n    index = (index + 1) % 1024;\n  jitCache[index] = compile(name);\n}",
    color: "from-yellow-500 to-yellow-600",
  },
  {
    icon: <HardDrive size={40} />,
    title: "File Systems",
    description:
      "Sistemas de arquivos modernos usam tabelas hash abertas para indexar inodes e blocos.",
    example:
      "// Inode lookup\nstruct inode_table {\n  inode entries[MAX];\n};\nint find_inode(int id) {\n  int idx = id % MAX;\n  while (table[idx].id != id)\n    idx = (idx + 1) % MAX;\n  return idx;\n}",
    color: "from-orange-600 to-red-600",
  },
  {
    icon: <Layers size={40} />,
    title: "Bloom Filters",
    description:
      "Estruturas probabilísticas combinam hash aberto com múltiplas funções hash para testes de pertinência.",
    example:
      "class BloomFilter {\n  constructor(size) {\n    this.bits = new Array(size).fill(0);\n  }\n  add(key) {\n    let h1 = hash1(key) % size;\n    let h2 = hash2(key) % size;\n    this.bits[h1] = this.bits[h2] = 1;\n  }\n}",
    color: "from-amber-600 to-orange-600",
  },
];

export default function UseCases() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Casos de Uso de Endereçamento Aberto
        </h2>
        <p className="text-xl text-gray-600">
          Aplicações reais onde endereçamento aberto é essencial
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

      {/* Métodos de Sondagem */}
      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          🔍 Métodos de Sondagem
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-orange-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-orange-800 mb-3">Linear</h4>
            <p className="text-sm text-gray-700 mb-3">
              <code className="bg-orange-100 px-2 py-1 rounded">
                h(k, i) = (h'(k) + i) mod m
              </code>
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Simples de implementar</li>
              <li>✓ Boa localidade de cache</li>
              <li>✗ Clustering primário</li>
              <li>✗ Performance degrada com α alto</li>
            </ul>
          </div>

          <div className="bg-amber-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-amber-800 mb-3">
              Quadrática
            </h4>
            <p className="text-sm text-gray-700 mb-3">
              <code className="bg-amber-100 px-2 py-1 rounded">
                h(k, i) = (h'(k) + c₁i + c₂i²) mod m
              </code>
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Reduz clustering primário</li>
              <li>✓ Melhor distribuição</li>
              <li>✗ Clustering secundário</li>
              <li>✗ Pode não explorar toda tabela</li>
            </ul>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-yellow-800 mb-3">
              Hash Duplo
            </h4>
            <p className="text-sm text-gray-700 mb-3">
              <code className="bg-yellow-100 px-2 py-1 rounded">
                h(k, i) = (h₁(k) + i·h₂(k)) mod m
              </code>
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Elimina clustering</li>
              <li>✓ Melhor distribuição uniforme</li>
              <li>✗ Duas funções hash necessárias</li>
              <li>✗ Mais complexo</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Comparação de Performance */}
      <div className="bg-linear-to-r from-orange-50 to-amber-50 border-l-4 border-orange-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-orange-800 mb-4">
          📈 Performance por Fator de Carga
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-orange-100">
                <th className="p-2 text-left">Fator de Carga (α)</th>
                <th className="p-2 text-center">Sondagens Médias (Busca)</th>
                <th className="p-2 text-center">Performance</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 font-semibold">α = 0.5</td>
                <td className="p-2 text-center text-green-600 font-bold">
                  ~1.5
                </td>
                <td className="p-2 text-center text-green-600">Excelente</td>
              </tr>
              <tr className="border-b bg-orange-50">
                <td className="p-2 font-semibold">α = 0.7</td>
                <td className="p-2 text-center text-yellow-600 font-bold">
                  ~2.5
                </td>
                <td className="p-2 text-center text-yellow-600">Boa</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">α = 0.9</td>
                <td className="p-2 text-center text-orange-600 font-bold">
                  ~5.5
                </td>
                <td className="p-2 text-center text-orange-600">Degradada</td>
              </tr>
              <tr className="border-b bg-orange-50">
                <td className="p-2 font-semibold">α = 0.95</td>
                <td className="p-2 text-center text-red-600 font-bold">
                  ~10.5
                </td>
                <td className="p-2 text-center text-red-600">Ruim</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-600 mt-4">
          * Valores aproximados para sondagem linear. Hash duplo tem melhor
          performance em altos valores de α.
        </p>
      </div>
    </div>
  );
}
