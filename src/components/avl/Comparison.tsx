export default function Comparison() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
        AVL vs Outras Árvores
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-2xl p-6 ring-2 ring-emerald-400">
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
          ⚖️ Comparação de Altura
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-emerald-500 to-teal-500 text-white">
                <th className="p-4 text-left">Nós</th>
                <th className="p-4 text-center">AVL (altura)</th>
                <th className="p-4 text-center">Red-Black</th>
                <th className="p-4 text-center">BST (pior)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4">100</td>
                <td className="p-4 text-center bg-emerald-50">~7</td>
                <td className="p-4 text-center">~8</td>
                <td className="p-4 text-center bg-red-50">100</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">1,000</td>
                <td className="p-4 text-center bg-emerald-50">~10</td>
                <td className="p-4 text-center">~12</td>
                <td className="p-4 text-center bg-red-50">1,000</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">10,000</td>
                <td className="p-4 text-center bg-emerald-50">~14</td>
                <td className="p-4 text-center">~16</td>
                <td className="p-4 text-center bg-red-50">10,000</td>
              </tr>
              <tr>
                <td className="p-4">1,000,000</td>
                <td className="p-4 text-center bg-emerald-50">~20</td>
                <td className="p-4 text-center">~24</td>
                <td className="p-4 text-center bg-red-50">1,000,000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-emerald-800 mb-3">
            ✅ Use AVL quando:
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Buscas são mais frequentes que inserções</li>
            <li>• Precisa de altura mínima garantida</li>
            <li>• Leituras em tempo crítico</li>
            <li>• Balanceamento estrito é necessário</li>
          </ul>
        </div>

        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-red-800 mb-3">
            ⚡ Use Red-Black quando:
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Inserções/remoções são frequentes</li>
            <li>• Menos rotações são desejáveis</li>
            <li>• Balanceamento flexível é aceitável</li>
            <li>• Usado em bibliotecas padrão (C++ STL, Java)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
