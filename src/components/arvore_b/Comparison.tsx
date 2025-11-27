export default function Comparison() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Comparação: B-tree vs B+ vs AVL
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-2xl p-6 ring-2 ring-indigo-400">
          <h3 className="text-2xl font-bold mb-4 text-indigo-600">
            🌳 Árvore B
          </h3>
          <div className="space-y-3">
            <div className="bg-indigo-50 p-3 rounded">
              <p className="font-semibold text-indigo-800">Busca</p>
              <p className="text-2xl text-indigo-600">O(log n)</p>
            </div>
            <div className="bg-indigo-50 p-3 rounded">
              <p className="font-semibold text-indigo-800">Inserção</p>
              <p className="text-2xl text-indigo-600">O(log n)</p>
            </div>
            <div className="bg-indigo-50 p-3 rounded">
              <p className="font-semibold text-indigo-800">Dados</p>
              <p className="text-sm text-indigo-700">Em todos os nós</p>
            </div>
            <div className="bg-indigo-50 p-3 rounded">
              <p className="font-semibold text-indigo-800">Uso</p>
              <p className="text-sm text-indigo-700">Sistemas de arquivos</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-2xl p-6 ring-2 ring-purple-400">
          <h3 className="text-2xl font-bold mb-4 text-purple-600">
            🌲 Árvore B+
          </h3>
          <div className="space-y-3">
            <div className="bg-purple-50 p-3 rounded">
              <p className="font-semibold text-purple-800">Busca</p>
              <p className="text-2xl text-purple-600">O(log n)</p>
            </div>
            <div className="bg-purple-50 p-3 rounded">
              <p className="font-semibold text-purple-800">Inserção</p>
              <p className="text-2xl text-purple-600">O(log n)</p>
            </div>
            <div className="bg-purple-50 p-3 rounded">
              <p className="font-semibold text-purple-800">Dados</p>
              <p className="text-sm text-purple-700">Apenas nas folhas</p>
            </div>
            <div className="bg-purple-50 p-3 rounded">
              <p className="font-semibold text-purple-800">Uso</p>
              <p className="text-sm text-purple-700">Bancos de dados</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-2xl p-6">
          <h3 className="text-2xl font-bold mb-4 text-emerald-600">
            🌿 Árvore AVL
          </h3>
          <div className="space-y-3">
            <div className="bg-emerald-50 p-3 rounded">
              <p className="font-semibold text-emerald-800">Busca</p>
              <p className="text-2xl text-emerald-600">O(log n)</p>
            </div>
            <div className="bg-emerald-50 p-3 rounded">
              <p className="font-semibold text-emerald-800">Inserção</p>
              <p className="text-2xl text-emerald-600">O(log n)</p>
            </div>
            <div className="bg-emerald-50 p-3 rounded">
              <p className="font-semibold text-emerald-800">Estrutura</p>
              <p className="text-sm text-emerald-700">Binária (2 filhos)</p>
            </div>
            <div className="bg-emerald-50 p-3 rounded">
              <p className="font-semibold text-emerald-800">Uso</p>
              <p className="text-sm text-emerald-700">Memória RAM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          ⚖️ B-tree vs B+ tree - Diferenças Principais
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-indigo-500 to-purple-500 text-white">
                <th className="p-4 text-left">Característica</th>
                <th className="p-4 text-center">Árvore B</th>
                <th className="p-4 text-center">Árvore B+</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4 font-semibold">Armazenamento de Dados</td>
                <td className="p-4 text-center bg-indigo-50">Todos os nós</td>
                <td className="p-4 text-center bg-purple-50">Apenas folhas</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Nós Internos</td>
                <td className="p-4 text-center bg-indigo-50">Chaves + Dados</td>
                <td className="p-4 text-center bg-purple-50">Apenas chaves</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Conexão entre Folhas</td>
                <td className="p-4 text-center bg-indigo-50">Não</td>
                <td className="p-4 text-center bg-purple-50">
                  Sim (lista ligada)
                </td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Varredura Sequencial</td>
                <td className="p-4 text-center bg-indigo-50">
                  Requer percorrer toda árvore
                </td>
                <td className="p-4 text-center bg-purple-50">
                  Eficiente (percorre folhas)
                </td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Duplicação de Chaves</td>
                <td className="p-4 text-center bg-indigo-50">Não</td>
                <td className="p-4 text-center bg-purple-50">
                  Sim (nós internos)
                </td>
              </tr>
              <tr>
                <td className="p-4 font-semibold">Melhor Para</td>
                <td className="p-4 text-center bg-indigo-50">
                  Buscas pontuais
                </td>
                <td className="p-4 text-center bg-purple-50">Range queries</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          📊 Comparação de Altura e Chaves por Nó
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-indigo-500 to-purple-500 text-white">
                <th className="p-4 text-left">Total de Chaves</th>
                <th className="p-4 text-center">B/B+ (ordem 100)</th>
                <th className="p-4 text-center">AVL (binária)</th>
                <th className="p-4 text-center">Acessos ao Disco</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4">10,000</td>
                <td className="p-4 text-center bg-indigo-50">~3</td>
                <td className="p-4 text-center bg-emerald-50">~14</td>
                <td className="p-4 text-center bg-indigo-50">3 vs 14</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">100,000</td>
                <td className="p-4 text-center bg-indigo-50">~3-4</td>
                <td className="p-4 text-center bg-emerald-50">~17</td>
                <td className="p-4 text-center bg-indigo-50">4 vs 17</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">1,000,000</td>
                <td className="p-4 text-center bg-indigo-50">~4</td>
                <td className="p-4 text-center bg-emerald-50">~20</td>
                <td className="p-4 text-center bg-indigo-50">4 vs 20</td>
              </tr>
              <tr>
                <td className="p-4">10,000,000</td>
                <td className="p-4 text-center bg-indigo-50">~5</td>
                <td className="p-4 text-center bg-emerald-50">~24</td>
                <td className="p-4 text-center bg-indigo-50">5 vs 24</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-indigo-800 mb-3">
            ✅ Use Árvores B/B+ quando:
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Dados estão em disco/SSD (armazenamento secundário)</li>
            <li>• Precisa minimizar acessos ao disco</li>
            <li>• Trabalha com grandes volumes de dados</li>
            <li>• Implementa bancos de dados ou sistemas de arquivos</li>
            <li>• Range queries são frequentes (B+)</li>
          </ul>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-emerald-800 mb-3">
            ⚡ Use AVL quando:
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Dados estão em memória RAM</li>
            <li>• Estrutura de dados é relativamente pequena</li>
            <li>• Buscas individuais são mais comuns</li>
            <li>• Precisa de balanceamento estrito</li>
            <li>• Implementa índices em memória</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-purple-800 mb-3">
          🎯 Por que Bancos de Dados Usam B+?
        </h4>
        <div className="text-gray-700 space-y-2">
          <p>
            ✓ <strong>Folhas ligadas:</strong> Permite varrer intervalos de
            valores eficientemente
          </p>
          <p>
            ✓ <strong>Nós internos maiores:</strong> Podem ter mais ponteiros,
            reduzindo altura
          </p>
          <p>
            ✓ <strong>Cache-friendly:</strong> Nós internos menores cabem melhor
            em cache
          </p>
          <p>
            ✓ <strong>Range queries:</strong> SELECT * FROM users WHERE age
            BETWEEN 20 AND 30
          </p>
          <p>
            ✓ <strong>Consistente:</strong> Todos os dados nas folhas,
            facilitando manutenção
          </p>
        </div>
      </div>
    </div>
  );
}
