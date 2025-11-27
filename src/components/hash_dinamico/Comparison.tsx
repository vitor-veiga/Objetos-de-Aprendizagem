export default function Comparison() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
        Hash Dinâmico vs Hash Estático
      </h2>
      <p className="text-center text-gray-600 mb-8 text-lg">
        Compare as abordagens estática e dinâmica para tabelas hash
      </p>

      {/* Tabela Comparativa */}
      <div className="bg-white rounded-xl shadow-2xl p-6 overflow-x-auto mb-8">
        <h3 className="text-2xl font-bold mb-4 text-gray-800">
          📊 Comparação Direta
        </h3>
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">Característica</th>
              <th className="p-3 text-center">Hash Estático</th>
              <th className="p-3 text-center">Hash Dinâmico</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b bg-indigo-50">
              <td className="p-3 font-semibold">Tamanho da Tabela</td>
              <td className="p-3 text-center">Fixo</td>
              <td className="p-3 text-center text-indigo-600 font-bold">
                Cresce dinamicamente
              </td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Limite de Elementos</td>
              <td className="p-3 text-center">Limitado ao tamanho inicial</td>
              <td className="p-3 text-center text-green-600 font-bold">
                Ilimitado (cresce conforme necessário)
              </td>
            </tr>
            <tr className="border-b bg-gray-50">
              <td className="p-3 font-semibold">Fator de Carga Máximo</td>
              <td className="p-3 text-center">Pode exceder 1.0</td>
              <td className="p-3 text-center text-indigo-600 font-bold">
                Mantido ≤ 0.75
              </td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Performance</td>
              <td className="p-3 text-center">Degrada com α alto</td>
              <td className="p-3 text-center text-green-600 font-bold">
                Constante O(1)
              </td>
            </tr>
            <tr className="border-b bg-gray-50">
              <td className="p-3 font-semibold">Uso de Memória</td>
              <td className="p-3 text-center text-green-600 font-bold">
                Previsível
              </td>
              <td className="p-3 text-center">Cresce conforme necessário</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Complexidade Implementação</td>
              <td className="p-3 text-center text-green-600 font-bold">
                Simples
              </td>
              <td className="p-3 text-center">Mais complexa (rehashing)</td>
            </tr>
            <tr className="border-b bg-gray-50">
              <td className="p-3 font-semibold">Melhor Para</td>
              <td className="p-3 text-center">Tamanho conhecido</td>
              <td className="p-3 text-center text-indigo-600 font-bold">
                Tamanho desconhecido/variável
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Vantagens e Desvantagens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-green-800 mb-4">
            ✅ Vantagens do Hash Dinâmico
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Escalabilidade automática:</strong> Cresce conforme
                necessário
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Performance consistente:</strong> Mantém O(1) sempre
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Sem limite de elementos:</strong> Cresce indefinidamente
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Fator de carga ótimo:</strong> Sempre mantido baixo
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Uso eficiente de memória:</strong> Não desperdiça espaço
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-red-50 border-2 border-red-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-red-800 mb-4">
            ⚠️ Desvantagens do Hash Dinâmico
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Custo de rehash:</strong> O(n) para reorganizar
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Latência ocasional:</strong> Pausa durante rehashing
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Memória temporária:</strong> Precisa de 2× memória
                durante rehash
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Implementação complexa:</strong> Mais código e lógica
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Overhead de gerenciamento:</strong> Monitoramento de α
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Estratégias de Crescimento */}
      <div className="bg-white rounded-xl shadow-2xl p-6 mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          📈 Estratégias de Crescimento
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-indigo-800 mb-3">
              Duplicação
            </h4>
            <p className="text-sm text-gray-700 mb-3">
              <code className="bg-indigo-100 px-2 py-1 rounded">
                newSize = oldSize × 2
              </code>
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Simples de implementar</li>
              <li>✓ Amortizado O(1)</li>
              <li>✓ Crescimento exponencial</li>
              <li>✗ Pode desperdiçar memória</li>
            </ul>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-purple-800 mb-3">
              Próximo Primo
            </h4>
            <p className="text-sm text-gray-700 mb-3">
              <code className="bg-purple-100 px-2 py-1 rounded">
                newSize = nextPrime(oldSize × 2)
              </code>
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Melhor distribuição hash</li>
              <li>✓ Reduz clustering</li>
              <li>✓ Tamanhos ótimos</li>
              <li>✗ Cálculo de primo custoso</li>
            </ul>
          </div>

          <div className="bg-violet-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-violet-800 mb-3">
              Fator de Crescimento
            </h4>
            <p className="text-sm text-gray-700 mb-3">
              <code className="bg-violet-100 px-2 py-1 rounded">
                newSize = oldSize × 1.5
              </code>
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Mais econômico em memória</li>
              <li>✓ Crescimento moderado</li>
              <li>✓ Menos overhead</li>
              <li>✗ Mais rehashes necessários</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Quando Usar */}
      <div className="bg-linear-to-r from-indigo-50 to-purple-50 border-l-4 border-indigo-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-indigo-800 mb-3">
          💡 Quando usar Hash Dinâmico?
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <p className="font-semibold text-indigo-700 mb-2">✓ Use quando:</p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Tamanho final é desconhecido</li>
              <li>Número de elementos varia muito</li>
              <li>Performance constante é crítica</li>
              <li>Memória pode crescer conforme necessário</li>
              <li>Aplicação roda por longo período</li>
              <li>Dados crescem continuamente</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-purple-700 mb-2">
              ✗ Evite quando:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Tamanho máximo é conhecido</li>
              <li>Memória é severamente limitada</li>
              <li>Não pode haver pausas (tempo real)</li>
              <li>Aplicação de curta duração</li>
              <li>Simplicidade é mais importante</li>
              <li>Overhead de rehash é inaceitável</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
