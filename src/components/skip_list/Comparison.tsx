export default function Comparison() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Skip Lists vs Outras Estruturas
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-2xl p-6 ring-2 ring-amber-400">
          <h3 className="text-2xl font-bold mb-4 text-amber-600">
            🎲 Skip List
          </h3>
          <div className="space-y-3">
            <div className="bg-amber-50 p-3 rounded">
              <p className="font-semibold text-amber-800">Busca</p>
              <p className="text-2xl text-amber-600">O(log n) esperado</p>
            </div>
            <div className="bg-amber-50 p-3 rounded">
              <p className="font-semibold text-amber-800">Inserção</p>
              <p className="text-2xl text-amber-600">O(log n) esperado</p>
            </div>
            <div className="bg-amber-50 p-3 rounded">
              <p className="font-semibold text-amber-800">Balanceamento</p>
              <p className="text-sm text-amber-700">Probabilístico</p>
            </div>
            <div className="bg-amber-50 p-3 rounded">
              <p className="font-semibold text-amber-800">Implementação</p>
              <p className="text-sm text-amber-700">Muito simples</p>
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
              <p className="text-2xl text-emerald-600">O(log n) garantido</p>
            </div>
            <div className="bg-emerald-50 p-3 rounded">
              <p className="font-semibold text-emerald-800">Inserção</p>
              <p className="text-2xl text-emerald-600">O(log n) garantido</p>
            </div>
            <div className="bg-emerald-50 p-3 rounded">
              <p className="font-semibold text-emerald-800">Balanceamento</p>
              <p className="text-sm text-emerald-700">Rotações</p>
            </div>
            <div className="bg-emerald-50 p-3 rounded">
              <p className="font-semibold text-emerald-800">Implementação</p>
              <p className="text-sm text-emerald-700">Complexa</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-2xl p-6">
          <h3 className="text-2xl font-bold mb-4 text-red-600">🔴 Red-Black</h3>
          <div className="space-y-3">
            <div className="bg-red-50 p-3 rounded">
              <p className="font-semibold text-red-800">Busca</p>
              <p className="text-2xl text-red-600">O(log n) garantido</p>
            </div>
            <div className="bg-red-50 p-3 rounded">
              <p className="font-semibold text-red-800">Inserção</p>
              <p className="text-2xl text-red-600">O(log n) garantido</p>
            </div>
            <div className="bg-red-50 p-3 rounded">
              <p className="font-semibold text-red-800">Balanceamento</p>
              <p className="text-sm text-red-700">Cores + Rotações</p>
            </div>
            <div className="bg-red-50 p-3 rounded">
              <p className="font-semibold text-red-800">Implementação</p>
              <p className="text-sm text-red-700">Muito complexa</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-2xl p-8 mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          📊 Comparação Detalhada
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-amber-500 to-yellow-500 text-white">
                <th className="p-4 text-left">Característica</th>
                <th className="p-4 text-center">Skip List</th>
                <th className="p-4 text-center">AVL</th>
                <th className="p-4 text-center">Red-Black</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4 font-semibold">Busca</td>
                <td className="p-4 text-center bg-amber-50">O(log n) esp.</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Inserção</td>
                <td className="p-4 text-center bg-amber-50">O(log n) esp.</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Remoção</td>
                <td className="p-4 text-center bg-amber-50">O(log n) esp.</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Complexidade Código</td>
                <td className="p-4 text-center bg-green-50">Baixa</td>
                <td className="p-4 text-center bg-yellow-50">Alta</td>
                <td className="p-4 text-center bg-red-50">Muito Alta</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 font-semibold">Overhead Memória</td>
                <td className="p-4 text-center bg-yellow-50">Médio</td>
                <td className="p-4 text-center bg-green-50">Baixo</td>
                <td className="p-4 text-center bg-green-50">Baixo</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold">Paralelização</td>
                <td className="p-4 text-center bg-green-50">Fácil</td>
                <td className="p-4 text-center bg-yellow-50">Difícil</td>
                <td className="p-4 text-center bg-yellow-50">Difícil</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-amber-800 mb-3">
            ✅ Vantagens da Skip List
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Implementação muito mais simples</li>
            <li>• Fácil paralelização e lock-free</li>
            <li>• Não precisa de rotações complexas</li>
            <li>• Balanceamento probabilístico eficiente</li>
            <li>• Inserções e remoções mais rápidas</li>
          </ul>
        </div>

        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-red-800 mb-3">
            ⚠️ Desvantagens da Skip List
          </h4>
          <ul className="space-y-2 text-gray-700">
            <li>• Complexidade esperada, não garantida</li>
            <li>• Maior uso de memória (ponteiros extras)</li>
            <li>• Performance pode variar com má sorte</li>
            <li>• Menos cache-friendly que árvores</li>
            <li>• Não determinístico</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 bg-linear-to-r from-amber-50 to-yellow-50 border-l-4 border-amber-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-amber-800 mb-3">
          🎯 Quando usar Skip Lists?
        </h4>
        <div className="text-gray-700 space-y-2">
          <p>
            ✓ <strong>Simplicidade é prioridade:</strong> Código mais fácil de
            manter e debugar
          </p>
          <p>
            ✓ <strong>Sistemas concorrentes:</strong> Ótima para implementações
            lock-free
          </p>
          <p>
            ✓ <strong>Inserções/remoções frequentes:</strong> Mais rápido que
            árvores balanceadas
          </p>
          <p>
            ✓ <strong>Bancos de dados em memória:</strong> Redis, LevelDB usam
            Skip Lists
          </p>
        </div>
      </div>
    </div>
  );
}
