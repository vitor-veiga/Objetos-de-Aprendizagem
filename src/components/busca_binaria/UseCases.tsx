import { BookOpen, Database, FileSearch, Users, Calendar } from "lucide-react";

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
      "Buscar registros em índices ordenados de bancos de dados, como IDs ou timestamps.",
    example:
      "const userIds = [101, 205, 312, 418, 523, 647, 789];\nconst userId = binarySearch(userIds, 418);\n// Muito mais rápido que busca linear!",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: <BookOpen size={40} />,
    title: "Dicionários",
    description:
      "Encontrar palavras em dicionários digitais ordenados alfabeticamente.",
    example:
      'const dictionary = ["abacate", "banana", "caju", ...];\nconst word = binarySearch(dictionary, "banana");\n// Busca eficiente em milhares de palavras',
    color: "from-sky-500 to-sky-600",
  },
  {
    icon: <FileSearch size={40} />,
    title: "Arquivos Ordenados",
    description:
      "Localizar registros em arquivos grandes ordenados, como logs com timestamp.",
    example:
      "const timestamps = [1000, 2500, 3700, 5200, 6800];\nconst log = binarySearch(timestamps, 3700);\n// Encontra logs específicos rapidamente",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: <Users size={40} />,
    title: "Lista de Contatos",
    description:
      "Buscar contatos em listas ordenadas alfabeticamente, como agendas telefônicas.",
    example:
      'const contacts = ["Alice", "Bob", "Carlos", ...];\nconst index = binarySearch(contacts, "Carlos");\n// O(log n) mesmo com milhares de contatos',
    color: "from-teal-500 to-teal-600",
  },
  {
    icon: <Calendar size={40} />,
    title: "Eventos Agendados",
    description: "Encontrar eventos em calendários ordenados por data e hora.",
    example:
      'const events = [\n  {date: "2024-01-01", ...},\n  {date: "2024-01-15", ...}\n];\nconst event = binarySearch(events, \n  (e) => e.date === "2024-01-15"\n);',
    color: "from-indigo-500 to-indigo-600",
  },
];

export default function UseCases() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Casos de Uso da Busca Binária
        </h2>
        <p className="text-xl text-gray-600">
          Aplicações práticas onde a busca binária brilha por sua eficiência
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

      {/* Seção de Vantagens e Requisitos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-green-800 mb-4">
            ✅ Vantagens
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Extremamente eficiente:</strong> Complexidade O(log n),
                ideal para grandes conjuntos
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Escalabilidade:</strong> Performance não degrada
                significativamente com o crescimento
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Previsível:</strong> Sempre O(log n), nunca pior que
                isso
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Otimização de recursos:</strong> Reduz carga de CPU e
                tempo de resposta
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Padrão da indústria:</strong> Usado em sistemas de
                produção em todo o mundo
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-blue-50 border-2 border-blue-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-blue-800 mb-4">
            📋 Requisitos
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Array ordenado:</strong> Dados devem estar em ordem
                crescente ou decrescente
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Acesso aleatório:</strong> Estrutura deve permitir
                acesso direto por índice
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Custo de ordenação:</strong> Considerar tempo para
                ordenar se necessário
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Dados estáticos/semi-estáticos:</strong> Melhor para
                dados que não mudam frequentemente
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Comparações definidas:</strong> Necessário critério
                claro de ordenação
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Comparação de Performance */}
      <div className="bg-white rounded-xl shadow-2xl p-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          📊 Performance da Busca Binária
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-blue-500 to-cyan-500 text-white">
                <th className="p-4 text-left">Tamanho do Array</th>
                <th className="p-4 text-center">Comparações Máximas</th>
                <th className="p-4 text-center">Tempo Estimado*</th>
                <th className="p-4 text-center">Eficiência</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b bg-green-50">
                <td className="p-4 font-semibold">10 elementos</td>
                <td className="p-4 text-center">~4</td>
                <td className="p-4 text-center">&lt; 1 ms</td>
                <td className="p-4 text-center text-green-600 font-bold">
                  ✅ Excelente
                </td>
              </tr>
              <tr className="border-b bg-green-50">
                <td className="p-4 font-semibold">100 elementos</td>
                <td className="p-4 text-center">~7</td>
                <td className="p-4 text-center">&lt; 1 ms</td>
                <td className="p-4 text-center text-green-600 font-bold">
                  ✅ Excelente
                </td>
              </tr>
              <tr className="border-b bg-green-50">
                <td className="p-4 font-semibold">1.000 elementos</td>
                <td className="p-4 text-center">~10</td>
                <td className="p-4 text-center">&lt; 1 ms</td>
                <td className="p-4 text-center text-green-600 font-bold">
                  ✅ Excelente
                </td>
              </tr>
              <tr className="border-b bg-green-50">
                <td className="p-4 font-semibold">10.000 elementos</td>
                <td className="p-4 text-center">~14</td>
                <td className="p-4 text-center">&lt; 1 ms</td>
                <td className="p-4 text-center text-green-600 font-bold">
                  ✅ Excelente
                </td>
              </tr>
              <tr className="border-b bg-green-50">
                <td className="p-4 font-semibold">100.000 elementos</td>
                <td className="p-4 text-center">~17</td>
                <td className="p-4 text-center">~1 ms</td>
                <td className="p-4 text-center text-green-600 font-bold">
                  ✅ Excelente
                </td>
              </tr>
              <tr className="bg-green-100">
                <td className="p-4 font-semibold">1.000.000 elementos</td>
                <td className="p-4 text-center">~20</td>
                <td className="p-4 text-center">~2 ms</td>
                <td className="p-4 text-center text-green-700 font-bold">
                  ✅ Excelente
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

      {/* Comparação Visual */}
      <div className="mt-8 bg-linear-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-blue-800 mb-4">
          🚀 Poder da Busca Binária
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <p className="text-sm text-gray-600 mb-2">1 milhão de elementos</p>
            <p className="text-4xl font-bold text-blue-600">20</p>
            <p className="text-xs text-gray-500 mt-1">comparações máximas</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <p className="text-sm text-gray-600 mb-2">1 bilhão de elementos</p>
            <p className="text-4xl font-bold text-cyan-600">30</p>
            <p className="text-xs text-gray-500 mt-1">comparações máximas</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <p className="text-sm text-gray-600 mb-2">1 trilhão de elementos</p>
            <p className="text-4xl font-bold text-indigo-600">40</p>
            <p className="text-xs text-gray-500 mt-1">comparações máximas</p>
          </div>
        </div>
        <p className="text-sm text-gray-700 mt-4 text-center italic">
          Mesmo com trilhões de elementos, apenas ~40 comparações são
          necessárias!
        </p>
      </div>

      {/* Dica Final */}
      <div className="mt-8 bg-linear-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-blue-800 mb-3">
          💡 Quando usar Busca Binária?
        </h4>
        <div className="text-gray-700 space-y-2">
          <p>
            ✓ <strong>Arrays grandes</strong> (mais de 100 elementos)
          </p>
          <p>
            ✓ <strong>Dados ordenados</strong> ou que podem ser ordenados uma
            vez
          </p>
          <p>
            ✓ <strong>Múltiplas buscas</strong> no mesmo conjunto de dados
          </p>
          <p>
            ✓ <strong>Performance crítica</strong> e resposta rápida é essencial
          </p>
          <p>
            ✓ <strong>Sistemas de produção</strong> que lidam com grandes
            volumes
          </p>
          <p>
            ✓ <strong>APIs e serviços</strong> que precisam escalar
          </p>
        </div>
      </div>
    </div>
  );
}
