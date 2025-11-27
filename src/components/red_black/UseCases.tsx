import { Code, Database, Cpu, FileCode, GitBranch } from "lucide-react";

interface UseCase {
  icon: React.ReactNode;
  title: string;
  description: string;
  example: string;
  color: string;
}

const useCases: UseCase[] = [
  {
    icon: <Code size={40} />,
    title: "Java TreeMap/TreeSet",
    description:
      "A implementação padrão do Java usa Red-Black trees para TreeMap e TreeSet, oferecendo operações O(log n) garantidas.",
    example:
      '// Java TreeMap usa Red-Black internamente\nTreeMap<String, Integer> map = new TreeMap<>();\nmap.put("key", 100);\n// Inserção, busca e remoção O(log n)\n// Menos rotações que AVL',
    color: "from-red-500 to-red-600",
  },
  {
    icon: <Database size={40} />,
    title: "C++ STL (std::map, std::set)",
    description:
      "A biblioteca padrão do C++ implementa map e set usando Red-Black trees para balanceamento eficiente com menos rotações.",
    example:
      '// C++ map/set usa Red-Black\nstd::map<int, string> myMap;\nmyMap[42] = "answer";\n// Operações balanceadas\n// Performance consistente',
    color: "from-rose-500 to-rose-600",
  },
  {
    icon: <Cpu size={40} />,
    title: "Linux Completely Fair Scheduler",
    description:
      "O escalonador de processos do Linux usa Red-Black trees para gerenciar processos de forma eficiente e justa.",
    example:
      "// Linux CFS usa Red-Black para scheduling\nstruct task_struct *task;\nrb_tree_insert(&runqueue, task);\n// Seleção de processo O(log n)\n// Atualização rápida de prioridades",
    color: "from-pink-500 to-pink-600",
  },
  {
    icon: <FileCode size={40} />,
    title: "Gerenciamento de Memória Virtual",
    description:
      "Sistemas operacionais usam Red-Black trees para gerenciar áreas de memória virtual (VMA) de processos.",
    example:
      "// VM Areas no Linux kernel\nstruct vm_area_struct *vma;\nrb_insert(&mm->mm_rb, vma);\n// Busca de endereços rápida\n// Inserção/remoção eficiente",
    color: "from-red-400 to-rose-500",
  },
  {
    icon: <GitBranch size={40} />,
    title: "Banco de Dados e Índices",
    description:
      "Bancos de dados usam Red-Black trees para índices secundários onde inserções e remoções são frequentes.",
    example:
      "// Índice de banco de dados\nRBTree index = new RBTree();\nindex.insert(userId, record);\nRecord r = index.search(userId);\n// Balanceamento com baixo custo\n// Ideal para cargas mistas",
    color: "from-rose-400 to-pink-500",
  },
];

export default function UseCases() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Casos de Uso de Árvores Red-Black
        </h2>
        <p className="text-xl text-gray-600">
          Aplicações onde menos rotações e inserções frequentes são importantes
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-red-50 border-2 border-red-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-red-800 mb-4">✅ Vantagens</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Menos rotações:</strong> Máximo 2 rotações por inserção
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Inserções rápidas:</strong> Melhor performance para
                modificações
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Amplamente usado:</strong> Padrão em C++ STL e Java
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Memória eficiente:</strong> Apenas 1 bit para cor
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>O(log n) garantido:</strong> Todas operações
                logarítmicas
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-orange-50 border-2 border-orange-500 rounded-xl p-6">
          <h3 className="text-2xl font-bold text-orange-800 mb-4">
            ⚠️ Desvantagens
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Buscas mais lentas:</strong> Altura maior que AVL
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Implementação complexa:</strong> Regras de coloração
                delicadas
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Menos balanceada:</strong> Pode ter altura até 2x log n
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-orange-600 font-bold text-xl">•</span>
              <span className="text-gray-700">
                <strong>Código mais extenso:</strong> Muitos casos especiais
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-2xl p-8">
        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          📊 Performance das Árvores Red-Black
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-red-500 to-rose-500 text-white">
                <th className="p-4 text-left">Operação</th>
                <th className="p-4 text-center">Melhor Caso</th>
                <th className="p-4 text-center">Caso Médio</th>
                <th className="p-4 text-center">Pior Caso</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b bg-red-50">
                <td className="p-4 font-semibold">Busca</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b bg-rose-50">
                <td className="p-4 font-semibold">Inserção</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="border-b bg-pink-50">
                <td className="p-4 font-semibold">Remoção</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
                <td className="p-4 text-center">O(log n)</td>
              </tr>
              <tr className="bg-red-50">
                <td className="p-4 font-semibold">Espaço</td>
                <td className="p-4 text-center">O(n)</td>
                <td className="p-4 text-center">O(n)</td>
                <td className="p-4 text-center">O(n)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 bg-linear-to-r from-red-50 to-rose-50 border-l-4 border-red-500 p-6 rounded-lg">
        <h4 className="text-xl font-bold text-red-800 mb-3">
          💡 Quando usar Árvores Red-Black?
        </h4>
        <div className="text-gray-700 space-y-2">
          <p>
            ✓ <strong>Inserções/remoções frequentes:</strong> Quando
            modificações são comuns
          </p>
          <p>
            ✓ <strong>Bibliotecas padrão:</strong> Já implementado em C++ e Java
          </p>
          <p>
            ✓ <strong>Sistemas operacionais:</strong> Para gerenciamento de
            recursos
          </p>
          <p>
            ✓ <strong>Menos rotações:</strong> Quando o custo de rotação é alto
          </p>
          <p>
            ✓ <strong>Cargas mistas:</strong> Quando há leituras e escritas
            balanceadas
          </p>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-2xl p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          🎯 Propriedades das Red-Black Trees
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-red-50 p-6 rounded-lg">
            <h4 className="font-bold text-red-800 mb-3">
              5 Propriedades Fundamentais:
            </h4>
            <ol className="space-y-2 text-gray-700 list-decimal list-inside">
              <li>Todo nó é vermelho ou preto</li>
              <li>A raiz é sempre preta</li>
              <li>Todas folhas (NIL) são pretas</li>
              <li>Nó vermelho tem filhos pretos</li>
              <li>Todos caminhos têm mesmo número de nós pretos</li>
            </ol>
          </div>
          <div className="bg-rose-50 p-6 rounded-lg">
            <h4 className="font-bold text-rose-800 mb-3">Garantias:</h4>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Altura máxima: 2 log(n + 1)</li>
              <li>✓ Inserção: no máximo 2 rotações</li>
              <li>✓ Remoção: no máximo 3 rotações</li>
              <li>✓ Caminho mais longo ≤ 2x caminho mais curto</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
