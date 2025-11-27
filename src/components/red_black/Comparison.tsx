export default function Comparison() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Red-Black vs Outras Árvores
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-2xl p-6 ring-2 ring-red-400">
          <h3 className="text-2xl font-bold mb-4 text-red-600">
            🔴 Árvore Red-Black
          </h3>
          <div className="space-y-3">
            <div className="bg-red-50 p-3 rounded">
              <p className="font-semibold text-red-800">Busca</p>
              <p className="text-2xl text-red-600">O(log n)</p>
            </div>
            <div className="bg-red-50 p-3 rounded">
              <p className="font-semibold text-red-800">Inserção</p>
              <p className="text-2xl text-red-600">O(log n)</p>
            </div>
            <div className="bg-red-50 p-3 rounded">
              <p className="font-semibold text-red-800">Balanceamento</p>
              <p className="text-sm text-red-700">Flexível</p>
            </div>
            <div className="bg-red-50 p-3 rounded">
              <p className="font-semibold text-red-800">Rotações</p>
              <p className="text-sm text-red-700">Menos frequentes</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-2xl p-6">
          <h3 className="text-2xl font-bold mb-4 text-emerald-600">
            🌳 Árvore AVL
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
              <p className="font-semibold text-emerald-800">Balanceamento</p>
              <p className="text-sm text-emerald-700">Rígido (±1)</p>
            </div>
            <div className="bg-emerald-50 p-3 rounded">
              <p className="font-semibold text-emerald-800">Rotações</p>
              <p className="text-sm text-emerald-700">Mais frequentes</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-2xl p-6">
          <h3 className="text-2xl font-bold mb-4 text-gray-600">
            📦 BST Simples
          </h3>
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded">
              <p className="font-semibold text-gray-800">Busca</p>
              <p className="text-2xl text-gray-600">O(n) pior</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="font-semibold text-gray-800">Inserção</p>
              <p className="text-2xl text-gray-600">O(n) pior</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="font-semibold text-gray-800">Balanceamento</p>
              <p className="text-sm text-gray-700">Nenhum</p>
            </div>
            <div className="bg-gray-50 p-3 rounded">
              <p className="font-semibold text-gray-800">Rotações</p>
              <p className="text-sm text-gray-700">N/A</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          ⚖️ Comparação de Performance
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-red-500 to-rose-500 text-white">
                <th className="p-4 text-left">Operação</th>
                <th className="p-4 text-center">Red-Black</th>
                <th className="p-4 text-center">AVL</th>
                <th className="p-4 text-center">BST (pior)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4 font-semibold">Busca</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center bg-emerald-50">O(log n) ⚡</td>
                <td className="p-4 text-center bg-red-50">O(n)</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Inserção</td>
                <td className="p-4 text-center bg-red-50">O(log n) ⚡</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center bg-red-50">O(n)</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Remoção</td>
                <td className="p-4 text-center bg-red-50">O(log n) ⚡</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center bg-red-50">O(n)</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Rotações (inserção)</td>
                <td className="p-4 text-center bg-red-50">≤ 2 ⚡</td>
                <td className="p-4 text-center">≤ 1.44 log n</td>
                <td className="p-4 text-center">0</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold">Altura máxima</td>
                <td className="p-4 text-center">2 log(n+1)</td>
                <td className="p-4 text-center bg-emerald-50">1.44 log n ⚡</td>
                <td className="p-4 text-center bg-red-50">n</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-red-800 mb-3">
            ✅ Use Red-Black quando:
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Inserções/remoções são frequentes</li>
            <li>• Menos rotações são desejáveis</li>
            <li>• Usado em bibliotecas padrão (C++, Java)</li>
            <li>• Balanceamento flexível é aceitável</li>
            <li>• Performance de escrita é crítica</li>
          </ul>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-emerald-800 mb-3">
            ⚡ Use AVL quando:
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Buscas são mais frequentes</li>
            <li>• Precisa de altura mínima garantida</li>
            <li>• Leituras em tempo crítico</li>
            <li>• Balanceamento estrito é necessário</li>
            <li>• Performance de leitura é crítica</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-2xl p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          🎯 Diferenças Principais
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold text-red-600 mb-3 text-lg">
              Red-Black Trees:
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Máximo 2 rotações por inserção</li>
              <li>✓ Altura pode ser até 2x log n</li>
              <li>✓ Coloração usa 1 bit extra</li>
              <li>✓ Mais rápida para inserções</li>
              <li>✓ Usada em Linux kernel, Java TreeMap</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-emerald-600 mb-3 text-lg">
              AVL Trees:
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Pode ter múltiplas rotações</li>
              <li>✓ Altura sempre ≤ 1.44 log n</li>
              <li>✓ Armazena altura em cada nó</li>
              <li>✓ Mais rápida para buscas</li>
              <li>✓ Melhor para bancos de dados</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
