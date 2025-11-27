import { Layers, Database, Zap, Globe, Server } from "lucide-react";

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
    title: "Java HashMap",
    description:
      "O HashMap do Java usa rehashing automático com fator de carga padrão de 0.75 e capacidade inicial de 16.",
    example:
      '// Java HashMap\nHashMap<String, Integer> map = \n  new HashMap<>();\n\n// Cresce automaticamente\nfor (int i = 0; i < 1000; i++) {\n  map.put("key" + i, i);\n}\n// Rehash interno quando α > 0.75',
    color: "from-indigo-500 to-indigo-600",
  },
  {
    icon: <Globe size={40} />,
    title: "JavaScript Map/Object",
    description:
      "Engine V8 do Chrome usa hash tables dinâmicas para objetos JavaScript, crescendo conforme necessário.",
    example:
      "// JavaScript crescimento dinâmico\nconst obj = {};\n\n// Adiciona propriedades ilimitadas\nfor (let i = 0; i < 100000; i++) {\n  obj[`prop${i}`] = i;\n}\n// Hash table cresce automaticamente!",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: <Server size={40} />,
    title: "Caches de Servidor",
    description:
      "Servidores web usam hash dinâmico para caches que crescem com tráfego, evitando perda de performance.",
    example:
      "class Cache {\n  constructor() {\n    this.table = new Array(16);\n    this.size = 0;\n    this.capacity = 16;\n  }\n  \n  set(key, value) {\n    if (this.size/this.capacity > 0.75)\n      this.rehash();\n    // ... insert\n  }\n}",
    color: "from-violet-500 to-violet-600",
  },
  {
    icon: <Zap size={40} />,
    title: "Bancos de Dados In-Memory",
    description:
      "Redis e Memcached usam hash tables dinâmicas para suportar crescimento de dados sem degradação.",
    example:
      "// Redis implementação\nstruct dict {\n  dictEntry **table;\n  unsigned long size;\n  unsigned long used;\n};\n\n// Rehash incremental\nvoid dictRehash(dict *d, int n) {\n  // Move n buckets\n}",
    color: "from-indigo-600 to-purple-600",
  },
  {
    icon: <Layers size={40} />,
    title: "Symbol Tables em Compiladores",
    description:
      "Compiladores mantém tabelas de símbolos que crescem dinamicamente durante parsing de código.",
    example:
      "class SymbolTable {\n  constructor() {\n    this.symbols = new Map();\n  }\n  \n  addSymbol(name, type) {\n    // Map cresce automaticamente\n    this.symbols.set(name, type);\n  }\n}",
    color: "from-purple-600 to-indigo-600",
  },
];

export default function UseCases() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Casos de Uso de Hash Dinâmico
        </h2>
        <p className="text-xl text-gray-600">
          Aplicações reais onde rehashing é essencial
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

      {/* Análise Amortizada */}
      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          ⏱️ Análise Amortizada do Rehashing
        </h3>

        <div className="bg-indigo-50 p-6 rounded-lg mb-6">
          <h4 className="text-xl font-bold text-indigo-800 mb-4">
            Por que O(1) Amortizado?
          </h4>
          <div className="space-y-4 text-gray-700">
            <p>
              <strong>Custo Total:</strong> Para inserir n elementos com
              rehashing:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>
                Cada inserção normal: <code>O(1)</code>
              </li>
              <li>Rehashes ocorrem em tamanhos: 1, 2, 4, 8, 16, ..., n</li>
              <li>
                Custo total de rehash: 1 + 2 + 4 + 8 + ... + n ={" "}
                <code>2n - 1</code>
              </li>
              <li>
                Custo total: <code>n (inserções) + 2n (rehash) = 3n</code>
              </li>
              <li>
                Custo por operação: <code>3n / n = O(1)</code> ✅
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-50 p-6 rounded-lg text-center">
            <p className="text-sm text-green-800 font-semibold mb-2">
              Inserções Normais
            </p>
            <p className="text-4xl font-bold text-green-600 mb-2">99%+</p>
            <p className="text-xs text-gray-600">
              Maioria das operações são O(1) puro
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg text-center">
            <p className="text-sm text-yellow-800 font-semibold mb-2">
              Operações com Rehash
            </p>
            <p className="text-4xl font-bold text-yellow-600 mb-2">{"<"}1%</p>
            <p className="text-xs text-gray-600">
              Rehash ocorre muito raramente
            </p>
          </div>

          <div className="bg-indigo-50 p-6 rounded-lg text-center">
            <p className="text-sm text-indigo-800 font-semibold mb-2">
              Custo Amortizado
            </p>
            <p className="text-4xl font-bold text-indigo-600 mb-2">O(1)</p>
            <p className="text-xs text-gray-600">
              Média por operação é constante
            </p>
          </div>
        </div>
      </div>

      {/* Técnicas Avançadas */}
      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          🚀 Técnicas Avançadas de Rehashing
        </h3>

        <div className="space-y-6">
          <div className="bg-purple-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-purple-800 mb-3">
              1. Rehashing Incremental (Redis)
            </h4>
            <p className="text-gray-700 mb-3">
              Em vez de rehash completo, move poucos elementos por vez para
              evitar pausas longas.
            </p>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
              <code>{`// Rehash incremental
function incrementalRehash(dict, steps) {
  for (let i = 0; i < steps; i++) {
    // Move um bucket por vez
    moveBucket(dict.oldTable, dict.newTable);
  }
}`}</code>
            </pre>
          </div>

          <div className="bg-indigo-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-indigo-800 mb-3">
              2. Shrinking (Encolhimento)
            </h4>
            <p className="text-gray-700 mb-3">
              Tabela também pode encolher quando α {"<"} 0.25 para economizar
              memória.
            </p>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
              <code>{`function checkShrink() {
  if (size / capacity < 0.25) {
    rehash(capacity / 2);
  }
}`}</code>
            </pre>
          </div>

          <div className="bg-violet-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-violet-800 mb-3">
              3. Two-Level Hashing
            </h4>
            <p className="text-gray-700 mb-3">
              Mantém duas tabelas simultaneamente durante rehash para não
              bloquear operações.
            </p>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
              <code>{`class DualTable {
  constructor() {
    this.oldTable = [...];
    this.newTable = null;
    this.rehashing = false;
  }
  
  get(key) {
    // Busca em ambas durante rehash
    return this.newTable?.get(key) 
      || this.oldTable.get(key);
  }
}`}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Comparação de Performance */}
      <div className="bg-linear-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-indigo-800 mb-4">
          📊 Performance em Produção
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-indigo-100">
                <th className="p-2 text-left">Implementação</th>
                <th className="p-2 text-center">Fator de Carga Típico</th>
                <th className="p-2 text-center">Estratégia de Crescimento</th>
                <th className="p-2 text-center">Tempo de Rehash</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 font-semibold">Java HashMap</td>
                <td className="p-2 text-center">0.75</td>
                <td className="p-2 text-center">2× (potência de 2)</td>
                <td className="p-2 text-center text-yellow-600">Bloqueante</td>
              </tr>
              <tr className="border-b bg-indigo-50">
                <td className="p-2 font-semibold">Python dict</td>
                <td className="p-2 text-center">0.66</td>
                <td className="p-2 text-center">2× (otimizado)</td>
                <td className="p-2 text-center text-yellow-600">Bloqueante</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">Redis dict</td>
                <td className="p-2 text-center">1.0</td>
                <td className="p-2 text-center">2× (incremental)</td>
                <td className="p-2 text-center text-green-600">
                  Não-bloqueante
                </td>
              </tr>
              <tr className="border-b bg-indigo-50">
                <td className="p-2 font-semibold">C++ unordered_map</td>
                <td className="p-2 text-center">1.0</td>
                <td className="p-2 text-center">2× ou maior primo</td>
                <td className="p-2 text-center text-yellow-600">Bloqueante</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
