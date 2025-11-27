import { Database, Globe, ShoppingBag, Users, FileText } from "lucide-react";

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
    title: "Banco de Dados",
    description:
      "Índices de banco de dados usam hash para localização rápida de registros por chave primária.",
    example:
      'const userDB = new HashMap();\nuserDB.set("user123", {\n  name: "João",\n  email: "joao@email.com"\n});\n// Busca em O(1)!',
    color: "from-green-500 to-green-600",
  },
  {
    icon: <Globe size={40} />,
    title: "Cache Web",
    description:
      "Sistemas de cache usam hash tables para armazenar páginas e respostas HTTP por URL.",
    example:
      "const cache = new HashMap();\ncache.set(url, response);\nif (cache.has(url)) {\n  return cache.get(url);\n}",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: <ShoppingBag size={40} />,
    title: "Carrinho de Compras",
    description:
      "E-commerces usam hash tables para gerenciar itens no carrinho por ID do produto.",
    example:
      "const cart = new HashMap();\ncart.set(productId, {\n  quantity: 2,\n  price: 99.90\n});\n// Atualização rápida",
    color: "from-teal-500 to-teal-600",
  },
  {
    icon: <Users size={40} />,
    title: "Sessões de Usuário",
    description:
      "Servidores web armazenam sessões de usuários em hash tables indexadas por session ID.",
    example:
      "const sessions = new HashMap();\nsessions.set(sessionId, {\n  userId: 123,\n  loginTime: Date.now()\n});",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: <FileText size={40} />,
    title: "Compiladores",
    description:
      "Tabelas de símbolos em compiladores usam hash para armazenar variáveis e funções.",
    example:
      'const symbolTable = new HashMap();\nsymbolTable.set("myVar", {\n  type: "int",\n  scope: "global"\n});',
    color: "from-lime-500 to-lime-600",
  },
];

export default function UseCases() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Casos de Uso de Hash Encadeado
        </h2>
        <p className="text-xl text-gray-600">
          Aplicações reais onde tabelas hash são essenciais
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

      {/* Implementações Reais */}
      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          🌟 Implementações Famosas
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-green-800 mb-3">
              JavaScript
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>Map e Set:</strong> Implementados com hash tables
              </li>
              <li>
                <strong>Objetos:</strong> Propriedades acessadas por hash
              </li>
              <li>
                <strong>WeakMap:</strong> Hash table com garbage collection
              </li>
            </ul>
          </div>

          <div className="bg-emerald-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-emerald-800 mb-3">Python</h4>
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>dict:</strong> Tabela hash nativa do Python
              </li>
              <li>
                <strong>set:</strong> Conjunto implementado com hash
              </li>
              <li>
                <strong>__hash__():</strong> Método para objetos customizados
              </li>
            </ul>
          </div>

          <div className="bg-teal-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-teal-800 mb-3">Java</h4>
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>HashMap:</strong> Implementação clássica
              </li>
              <li>
                <strong>HashSet:</strong> Baseado em HashMap
              </li>
              <li>
                <strong>Hashtable:</strong> Versão thread-safe
              </li>
            </ul>
          </div>

          <div className="bg-cyan-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-cyan-800 mb-3">Redis</h4>
            <ul className="space-y-2 text-gray-700">
              <li>
                <strong>Hashes:</strong> Tipo de dado nativo
              </li>
              <li>
                <strong>Cache distribuído:</strong> Hash tables em memória
              </li>
              <li>
                <strong>O(1) operations:</strong> Performance excepcional
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Funções Hash Comuns */}
      <div className="bg-linear-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-green-800 mb-4">
          🔢 Funções Hash Comuns
        </h4>
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-lg">
            <p className="font-semibold text-gray-800 mb-1">Módulo Simples</p>
            <code className="text-sm text-green-600">hash(k) = k % m</code>
            <p className="text-xs text-gray-600 mt-1">
              Onde m é o tamanho da tabela (prefira números primos)
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <p className="font-semibold text-gray-800 mb-1">
              Multiplicação (Knuth)
            </p>
            <code className="text-sm text-green-600">
              hash(k) = ⌊m(kA mod 1)⌋
            </code>
            <p className="text-xs text-gray-600 mt-1">
              Onde A ≈ 0.6180339887 (razão áurea)
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <p className="font-semibold text-gray-800 mb-1">String (DJB2)</p>
            <code className="text-sm text-green-600">
              hash = 5381; for char in str: hash = hash * 33 + char
            </code>
            <p className="text-xs text-gray-600 mt-1">
              Popular para strings, boa distribuição
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
