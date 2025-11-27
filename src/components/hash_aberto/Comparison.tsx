export default function Comparison() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
        Endereçamento Aberto vs Encadeamento
      </h2>
      <p className="text-center text-gray-600 mb-8 text-lg">
        Compare as duas principais técnicas de resolução de colisões em tabelas
        hash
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
              <th className="p-3 text-center">Endereçamento Aberto</th>
              <th className="p-3 text-center">Encadeamento</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b bg-orange-50">
              <td className="p-3 font-semibold">Armazenamento</td>
              <td className="p-3 text-center text-orange-600 font-bold">
                Direto no array
              </td>
              <td className="p-3 text-center">Listas ligadas</td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Memória Extra</td>
              <td className="p-3 text-center text-orange-600 font-bold">
                Não requer
              </td>
              <td className="p-3 text-center">Ponteiros das listas</td>
            </tr>
            <tr className="border-b bg-gray-50">
              <td className="p-3 font-semibold">Fator de Carga Ideal</td>
              <td className="p-3 text-center">α ≤ 0.7</td>
              <td className="p-3 text-center text-green-600 font-bold">
                α ≤ 1.0
              </td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Cache Performance</td>
              <td className="p-3 text-center text-orange-600 font-bold">
                Melhor (localidade)
              </td>
              <td className="p-3 text-center">Pior (ponteiros)</td>
            </tr>
            <tr className="border-b bg-gray-50">
              <td className="p-3 font-semibold">Remoção</td>
              <td className="p-3 text-center">Complexa (lazy deletion)</td>
              <td className="p-3 text-center text-green-600 font-bold">
                Simples
              </td>
            </tr>
            <tr className="border-b">
              <td className="p-3 font-semibold">Clustering</td>
              <td className="p-3 text-center">Pode ocorrer</td>
              <td className="p-3 text-center text-green-600 font-bold">
                Não ocorre
              </td>
            </tr>
          </tbody>
        </table>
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
                <strong>Menor uso de memória:</strong> Não precisa de ponteiros
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Melhor cache:</strong> Dados contíguos na memória
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Implementação simples:</strong> Apenas um array
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Performance previsível:</strong> Com α baixo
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
                <strong>Fator de carga limitado:</strong> Deve manter α {"<"}{" "}
                0.7
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Clustering:</strong> Agrupamento primário/secundário
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Remoção complexa:</strong> Precisa de marcadores
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Redimensionamento obrigatório:</strong> Ao atingir α
                máximo
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Quando Usar */}
      <div className="bg-linear-to-r from-orange-50 to-amber-50 border-l-4 border-orange-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-orange-800 mb-3">
          💡 Quando usar Endereçamento Aberto?
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <p className="font-semibold text-orange-700 mb-2">✓ Use quando:</p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Memória é crítica (sem ponteiros)</li>
              <li>Tamanho máximo é conhecido antecipadamente</li>
              <li>Poucas remoções são necessárias</li>
              <li>Performance de cache é importante</li>
              <li>Tabela pode ser redimensionada periodicamente</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-amber-700 mb-2">✗ Evite quando:</p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              <li>Muitas operações de remoção</li>
              <li>Fator de carga pode exceder 0.7</li>
              <li>Tamanho da tabela não pode crescer</li>
              <li>Clustering seria problemático</li>
              <li>Chaves têm padrões que causam colisões</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
