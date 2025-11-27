export default function Comparison() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
        Hash Encadeado vs Outras Estruturas
      </h2>
      <p className="text-center text-gray-600 mb-8 text-lg">
        Compare a eficiência das tabelas hash com outras estruturas de dados
      </p>

      {/* Tabela Comparativa */}
      <div className="bg-white rounded-xl shadow-2xl p-6 overflow-x-auto mb-8">
        <h3 className="text-2xl font-bold mb-4 text-gray-800">
          📊 Comparação de Complexidade
        </h3>
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">Estrutura</th>
              <th className="p-3 text-center">Busca</th>
              <th className="p-3 text-center">Inserção</th>
              <th className="p-3 text-center">Remoção</th>
              <th className="p-3 text-center">Requisitos</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b bg-green-50">
              <td className="p-3 font-semibold">Hash Encadeado</td>
              <td className="p-3 text-center text-green-600 font-bold">
                O(1) médio
              </td>
              <td className="p-3 text-center text-green-600 font-bold">
                O(1) médio
              </td>
              <td className="p-3 text-center text-green-600 font-bold">
                O(1) médio
              </td>
              <td className="p-3 text-center">Função hash boa</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Array</td>
              <td className="p-3 text-center">O(n)</td>
              <td className="p-3 text-center">O(1)*</td>
              <td className="p-3 text-center">O(n)</td>
              <td className="p-3 text-center">-</td>
            </tr>
            <tr className="border-b bg-gray-50">
              <td className="p-3 font-semibold">Array Ordenado</td>
              <td className="p-3 text-center">O(log n)</td>
              <td className="p-3 text-center">O(n)</td>
              <td className="p-3 text-center">O(n)</td>
              <td className="p-3 text-center">Mantém ordenação</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Árvore Binária</td>
              <td className="p-3 text-center">O(log n)</td>
              <td className="p-3 text-center">O(log n)</td>
              <td className="p-3 text-center">O(log n)</td>
              <td className="p-3 text-center">Balanceamento</td>
            </tr>
          </tbody>
        </table>
        <p className="text-sm text-gray-500 mt-4">
          * Inserção no final do array. No meio é O(n)
        </p>
      </div>

      {/* Vantagens e Desvantagens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-green-800 mb-4">
            ✅ Vantagens
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Operações O(1):</strong> Busca, inserção e remoção em
                tempo constante na média
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Resolve colisões:</strong> Encadeamento trata colisões
                de forma eficiente
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Dinâmico:</strong> Não precisa realocar toda a tabela ao
                crescer
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Simples:</strong> Implementação relativamente fácil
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
                <strong>Sem ordenação:</strong> Não mantém elementos ordenados
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Função hash:</strong> Qualidade depende da função hash
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Pior caso O(n):</strong> Muitas colisões degradam
                performance
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Memória extra:</strong> Ponteiros das listas
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Quando Usar */}
      <div className="bg-linear-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-green-800 mb-3">
          💡 Quando usar Hash Encadeado?
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <p className="font-semibold text-green-700 mb-2">✓ Use quando:</p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Precisa de operações rápidas (O(1))</li>
              <li>Tem boa função hash disponível</li>
              <li>Ordem dos elementos não importa</li>
              <li>Implementa dicionários ou caches</li>
              <li>Fator de carga controlado (α ≤ 1)</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-emerald-700 mb-2">
              ✗ Evite quando:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Precisa manter elementos ordenados</li>
              <li>Precisa de operações de range</li>
              <li>Memória é muito limitada</li>
              <li>Função hash não é confiável</li>
              <li>Poucas operações (overhead não vale)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
