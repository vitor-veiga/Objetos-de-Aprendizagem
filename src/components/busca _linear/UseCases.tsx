import { BookOpen, ShoppingCart, Search, Database, Mail } from "lucide-react";

interface UseCase {
  icon: React.ReactNode;
  title: string;
  description: string;
  example: string;
  color: string;
}

const useCases: UseCase[] = [
  {
    icon: <ShoppingCart size={40} />,
    title: "Lista de Compras",
    description:
      "Verificar se um item específico está na lista de compras antes de adicionar novamente.",
    example:
      'const items = ["Leite", "Pão", "Ovos"];\nif (linearSearch(items, "Leite")) {\n  console.log("Item já está na lista!");\n}',
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: <BookOpen size={40} />,
    title: "Busca em Catálogo",
    description:
      "Encontrar um livro específico em uma pequena biblioteca pessoal sem ordem definida.",
    example:
      'const books = ["Harry Potter", "1984", "Dom Casmurro"];\nconst found = linearSearch(books, "1984");\n// Retorna o índice do livro',
    color: "from-fuchsia-500 to-fuchsia-600",
  },
  {
    icon: <Search size={40} />,
    title: "Histórico de Navegação",
    description:
      "Procurar uma URL específica no histórico recente do navegador (não ordenado por URL).",
    example:
      'const history = getRecentHistory();\nif (linearSearch(history, "github.com")) {\n  console.log("Você já visitou este site!");\n}',
    color: "from-pink-500 to-pink-600",
  },
  {
    icon: <Database size={40} />,
    title: "Registros de Log",
    description:
      "Buscar uma mensagem de erro específica em logs de sistema não indexados.",
    example:
      'const logs = readLogFile();\nconst errorLine = linearSearch(logs, "ERROR 404");\nif (errorLine !== -1) {\n  console.log(`Erro encontrado na linha ${errorLine}`);\n}',
    color: "from-rose-500 to-rose-600",
  },
  {
    icon: <Mail size={40} />,
    title: "E-mails não Lidos",
    description:
      "Encontrar um e-mail de um remetente específico na caixa de entrada não ordenada.",
    example:
      'const emails = getInbox();\nconst email = linearSearch(emails, \n  (e) => e.from === "boss@company.com"\n);\n// Usando com função callback',
    color: "from-violet-500 to-violet-600",
  },
];

export default function UseCases() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Casos de Uso da Busca Linear
        </h2>
        <p className="text-xl text-gray-600">
          Exemplos práticos de onde a busca linear é aplicada no dia a dia
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {useCases.map((useCase, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all! hover:scale-105 hover:shadow-3xl"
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

      {/* Seção de Vantagens e Desvantagens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-green-800 mb-4">
            ✅ Vantagens
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Simplicidade:</strong> Fácil de implementar e entender
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Flexibilidade:</strong> Funciona em qualquer tipo de
                lista (ordenada ou não)
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Eficiente para listas pequenas:</strong> Para poucos
                elementos, a diferença de performance é mínima
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Não requer ordenação:</strong> Economiza tempo de
                pré-processamento
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Funciona com qualquer estrutura:</strong> Arrays, listas
                encadeadas, etc.
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-red-50 border-2 border-red-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-red-800 mb-4">
            ⚠️ Desvantagens
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Lentidão em grandes listas:</strong> Performance se
                degrada linearmente
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Ineficiente para buscas frequentes:</strong> Melhor usar
                estruturas indexadas
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Complexidade O(n):</strong> Não escalável para milhões
                de registros
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Desperdício se ordenado:</strong> Se a lista já está
                ordenada, busca binária é melhor
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Sem otimização:</strong> Sempre verifica todos os
                elementos no pior caso
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Comparação de Performance */}
      <div className="bg-white rounded-xl shadow-2xl p-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          📊 Comparação de Performance
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-purple-500 to-pink-500 text-white">
                <th className="p-4 text-left">Tamanho do Array</th>
                <th className="p-4 text-center">Comparações (Média)</th>
                <th className="p-4 text-center">Tempo Estimado*</th>
                <th className="p-4 text-center">Recomendação</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b bg-green-50">
                <td className="p-4 font-semibold">10 elementos</td>
                <td className="p-4 text-center">~5</td>
                <td className="p-4 text-center">&lt; 1 ms</td>
                <td className="p-4 text-center text-green-600 font-bold">
                  ✅ Ótimo
                </td>
              </tr>
              <tr className="border-b bg-green-50">
                <td className="p-4 font-semibold">100 elementos</td>
                <td className="p-4 text-center">~50</td>
                <td className="p-4 text-center">&lt; 1 ms</td>
                <td className="p-4 text-center text-green-600 font-bold">
                  ✅ Bom
                </td>
              </tr>
              <tr className="border-b bg-yellow-50">
                <td className="p-4 font-semibold">1.000 elementos</td>
                <td className="p-4 text-center">~500</td>
                <td className="p-4 text-center">~1 ms</td>
                <td className="p-4 text-center text-yellow-600 font-bold">
                  ⚠️ Aceitável
                </td>
              </tr>
              <tr className="border-b bg-orange-50">
                <td className="p-4 font-semibold">10.000 elementos</td>
                <td className="p-4 text-center">~5.000</td>
                <td className="p-4 text-center">~10 ms</td>
                <td className="p-4 text-center text-orange-600 font-bold">
                  ⚠️ Cuidado
                </td>
              </tr>
              <tr className="border-b bg-red-50">
                <td className="p-4 font-semibold">100.000 elementos</td>
                <td className="p-4 text-center">~50.000</td>
                <td className="p-4 text-center">~100 ms</td>
                <td className="p-4 text-center text-red-600 font-bold">
                  ❌ Evite
                </td>
              </tr>
              <tr className="bg-red-100">
                <td className="p-4 font-semibold">1.000.000 elementos</td>
                <td className="p-4 text-center">~500.000</td>
                <td className="p-4 text-center">~1 segundo</td>
                <td className="p-4 text-center text-red-700 font-bold">
                  ❌ Não use
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm text-gray-500 mt-4 text-center">
          * Tempos aproximados em JavaScript moderno. Valores reais dependem do
          hardware e ambiente.
        </p>
      </div>

      {/* Dica Final */}
      <div className="mt-8 bg-linear-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-purple-800 mb-3">
          💡 Quando escolher Busca Linear?
        </h4>
        <div className="text-gray-700 space-y-2">
          <p>
            ✓ <strong>Arrays pequenos</strong> (menos de 100 elementos)
          </p>
          <p>
            ✓ <strong>Dados não ordenados</strong> onde ordenar seria mais
            custoso
          </p>
          <p>
            ✓ <strong>Busca única</strong> ou poucas buscas
          </p>
          <p>
            ✓ <strong>Simplicidade é prioridade</strong> sobre performance
            máxima
          </p>
          <p>
            ✓ <strong>Listas dinâmicas</strong> que mudam frequentemente
          </p>
        </div>
      </div>
    </div>
  );
}
