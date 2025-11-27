import { useState, type ReactElement } from "react";

interface BTreeNode {
  keys: number[];
  children: BTreeNode[];
  isLeaf: boolean;
}

interface VisualizerProps {
  customArray: number[];
}

class BTree {
  root: BTreeNode | null = null;
  readonly order: number = 3; // Ordem da árvore (máximo de chaves por nó = 2*order - 1)

  constructor() {
    this.root = { keys: [], children: [], isLeaf: true };
  }

  // Insere um valor na árvore
  insert(key: number): void {
    const root = this.root!;

    if (root.keys.length === 2 * this.order - 1) {
      const newRoot: BTreeNode = { keys: [], children: [root], isLeaf: false };
      this.splitChild(newRoot, 0);
      this.root = newRoot;
      this.insertNonFull(newRoot, key);
    } else {
      this.insertNonFull(root, key);
    }
  }

  // Insere em um nó que não está cheio
  private insertNonFull(node: BTreeNode, key: number): void {
    let i = node.keys.length - 1;

    if (node.isLeaf) {
      node.keys.push(0);
      while (i >= 0 && key < node.keys[i]) {
        node.keys[i + 1] = node.keys[i];
        i--;
      }
      node.keys[i + 1] = key;
    } else {
      while (i >= 0 && key < node.keys[i]) {
        i--;
      }
      i++;

      if (node.children[i].keys.length === 2 * this.order - 1) {
        this.splitChild(node, i);
        if (key > node.keys[i]) {
          i++;
        }
      }
      this.insertNonFull(node.children[i], key);
    }
  }

  // Divide um nó filho
  private splitChild(parent: BTreeNode, index: number): void {
    const order = this.order;
    const fullChild = parent.children[index];
    const newChild: BTreeNode = {
      keys: [],
      children: [],
      isLeaf: fullChild.isLeaf,
    };

    const midIndex = order - 1;
    newChild.keys = fullChild.keys.splice(midIndex + 1);
    const midKey = fullChild.keys.pop()!;

    if (!fullChild.isLeaf) {
      newChild.children = fullChild.children.splice(order);
    }

    parent.children.splice(index + 1, 0, newChild);
    parent.keys.splice(index, 0, midKey);
  }

  // Reconstrói a árvore com novos valores
  buildTree(values: number[]): void {
    this.root = { keys: [], children: [], isLeaf: true };
    const sortedValues = [...values].sort((a, b) => a - b);
    for (const value of sortedValues) {
      this.insert(value);
    }
  }

  // Calcula a altura da árvore
  getHeight(node: BTreeNode | null = this.root): number {
    if (!node || node.keys.length === 0) return 0;
    if (node.isLeaf) return 1;
    return 1 + this.getHeight(node.children[0]);
  }
}

export default function Visualizer({ customArray }: VisualizerProps) {
  const [tree] = useState(() => new BTree());

  // Reconstruir árvore quando array mudar
  if (customArray.length > 0) {
    tree.buildTree(customArray);
  }

  const renderNode = (
    node: BTreeNode | null,
    x: number,
    y: number,
    width: number,
    level: number
  ): ReactElement[] => {
    if (!node || node.keys.length === 0) return [];

    const elements: ReactElement[] = [];
    const keyWidth = 40;
    const nodeWidth = node.keys.length * keyWidth + 10;
    const nodeX = x - nodeWidth / 2;

    // Renderizar linhas para os filhos primeiro (para ficarem atrás)
    if (!node.isLeaf && node.children.length > 0) {
      const childY = y + 100;
      const totalChildren = node.children.length;
      const spacing = width / (totalChildren + 1);

      node.children.forEach((child, idx) => {
        const childX = x - width / 2 + spacing * (idx + 1);
        const linkStartX = nodeX + idx * keyWidth + keyWidth / 2 + 5;

        elements.push(
          <line
            key={`line-${level}-${idx}`}
            x1={linkStartX}
            y1={y + 30}
            x2={childX}
            y2={childY}
            stroke="#6366f1"
            strokeWidth="2"
          />
        );

        elements.push(
          ...renderNode(child, childX, childY, width / 2, level + 1)
        );
      });
    }

    // Renderizar o nó (retângulo com múltiplas chaves)
    elements.push(
      <g key={`node-${level}-${x}`}>
        <rect
          x={nodeX}
          y={y}
          width={nodeWidth}
          height={50}
          fill={node.isLeaf ? "#a78bfa" : "#818cf8"}
          stroke="#4f46e5"
          strokeWidth="3"
          rx="8"
        />

        {/* Renderizar cada chave no nó */}
        {node.keys.map((key, idx) => (
          <g key={`key-${level}-${idx}`}>
            {idx > 0 && (
              <line
                x1={nodeX + idx * keyWidth + 5}
                y1={y + 5}
                x2={nodeX + idx * keyWidth + 5}
                y2={y + 45}
                stroke="#4f46e5"
                strokeWidth="2"
              />
            )}
            <text
              x={nodeX + idx * keyWidth + keyWidth / 2 + 5}
              y={y + 32}
              textAnchor="middle"
              fill="white"
              fontSize="16"
              fontWeight="bold"
            >
              {key}
            </text>
          </g>
        ))}

        {/* Indicador de tipo de nó */}
        <text
          x={nodeX + nodeWidth / 2}
          y={y + 65}
          textAnchor="middle"
          fill="#6b7280"
          fontSize="10"
          fontWeight="bold"
        >
          {node.isLeaf ? "FOLHA" : "INTERNO"}
        </text>
      </g>
    );

    return elements;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-2xl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Visualizador de Árvore B (Ordem 3)
      </h2>

      <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-lg mb-6">
        <p className="text-indigo-800 text-sm">
          <strong>Legenda:</strong> Roxo claro = Nó folha | Roxo escuro = Nó
          interno | Cada nó pode ter 2-5 chaves (ordem 3) | Linhas azuis
          conectam pais e filhos
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 overflow-x-auto">
        {customArray.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            Adicione valores para construir a árvore B
          </div>
        ) : (
          <svg width="100%" height="600" viewBox="0 0 1200 600">
            {renderNode(tree.root, 600, 40, 800, 0)}
          </svg>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-indigo-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-indigo-800 mb-1">
            Altura da Árvore
          </p>
          <p className="text-2xl font-bold text-indigo-600">
            {tree.getHeight()}
          </p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-purple-800 mb-1">
            Total de Chaves
          </p>
          <p className="text-2xl font-bold text-purple-600">
            {customArray.length}
          </p>
        </div>
        <div className="bg-violet-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-violet-800 mb-1">
            Ordem da Árvore
          </p>
          <p className="text-2xl font-bold text-violet-600">
            {tree.order} (max {2 * tree.order - 1} chaves/nó)
          </p>
        </div>
      </div>

      <div className="mt-6 bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
        <p className="text-sm text-purple-800">
          <strong>💡 Como funciona:</strong> Árvores B mantêm todos os nós folha
          no mesmo nível e cada nó contém múltiplas chaves ordenadas. Quando um
          nó fica cheio, ele é dividido, promovendo a chave do meio para o nó
          pai.
        </p>
      </div>
    </div>
  );
}
