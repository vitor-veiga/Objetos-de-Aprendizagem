import React, { useState } from "react";

interface AVLNode {
  value: number;
  height: number;
  left: AVLNode | null;
  right: AVLNode | null;
}

interface VisualizerProps {
  customArray: number[];
}

class AVLTree {
  root: AVLNode | null = null;

  getHeight(node: AVLNode | null): number {
    return node ? node.height : 0;
  }

  getBalance(node: AVLNode | null): number {
    return node ? this.getHeight(node.left) - this.getHeight(node.right) : 0;
  }

  rotateRight(y: AVLNode): AVLNode {
    const x = y.left!;
    const T2 = x.right;

    x.right = y;
    y.left = T2;

    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;
    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;

    return x;
  }

  rotateLeft(x: AVLNode): AVLNode {
    const y = x.right!;
    const T2 = y.left;

    y.left = x;
    x.right = T2;

    x.height = Math.max(this.getHeight(x.left), this.getHeight(x.right)) + 1;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;

    return y;
  }

  insert(node: AVLNode | null, value: number): AVLNode {
    if (!node) return { value, height: 1, left: null, right: null };

    if (value < node.value) {
      node.left = this.insert(node.left, value);
    } else if (value > node.value) {
      node.right = this.insert(node.right, value);
    } else {
      return node;
    }

    node.height =
      1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));

    const balance = this.getBalance(node);

    if (balance > 1 && node.left && value < node.left.value) {
      return this.rotateRight(node);
    }

    if (balance < -1 && node.right && value > node.right.value) {
      return this.rotateLeft(node);
    }

    if (balance > 1 && node.left && value > node.left.value) {
      node.left = this.rotateLeft(node.left);
      return this.rotateRight(node);
    }

    if (balance < -1 && node.right && value < node.right.value) {
      node.right = this.rotateRight(node.right);
      return this.rotateLeft(node);
    }

    return node;
  }

  buildTree(values: number[]): void {
    this.root = null;
    for (const value of values) {
      this.root = this.insert(this.root, value);
    }
  }
}

export default function Visualizer({ customArray }: VisualizerProps) {
  const [tree] = useState(() => new AVLTree());

  // Reconstruir árvore quando array mudar
  if (customArray.length > 0) {
    tree.buildTree(customArray);
  }

  const renderNode = (
    node: AVLNode | null,
    x: number,
    y: number,
    offsetX: number
  ): React.JSX.Element[] => {
    if (!node) return [];

    const elements: React.JSX.Element[] = [];
    const balance = tree.getBalance(node);

    // Linhas para filhos
    if (node.left) {
      elements.push(
        <line
          key={`line-left-${node.value}`}
          x1={x}
          y1={y}
          x2={x - offsetX}
          y2={y + 80}
          stroke="#10b981"
          strokeWidth="2"
        />
      );
      elements.push(...renderNode(node.left, x - offsetX, y + 80, offsetX / 2));
    }

    if (node.right) {
      elements.push(
        <line
          key={`line-right-${node.value}`}
          x1={x}
          y1={y}
          x2={x + offsetX}
          y2={y + 80}
          stroke="#10b981"
          strokeWidth="2"
        />
      );
      elements.push(
        ...renderNode(node.right, x + offsetX, y + 80, offsetX / 2)
      );
    }

    // Nó
    elements.push(
      <g key={`node-${node.value}`}>
        <circle
          cx={x}
          cy={y}
          r="25"
          fill={
            balance > 1 || balance < -1
              ? "#ef4444"
              : balance === 0
              ? "#10b981"
              : "#f59e0b"
          }
          stroke="#059669"
          strokeWidth="3"
        />
        <text
          x={x}
          y={y + 5}
          textAnchor="middle"
          fill="white"
          fontSize="16"
          fontWeight="bold"
        >
          {node.value}
        </text>
        <text
          x={x}
          y={y + 45}
          textAnchor="middle"
          fill="#6b7280"
          fontSize="12"
          fontWeight="bold"
        >
          h:{node.height} b:{balance}
        </text>
      </g>
    );

    return elements;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-2xl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Visualizador de Árvore AVL
      </h2>

      <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-lg mb-6">
        <p className="text-emerald-800 text-sm">
          <strong>Legenda:</strong> Verde = Balanceado | Laranja = Inclinação
          leve | Vermelho = Precisa rotação | h = altura | b = fator de
          balanceamento
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 overflow-x-auto">
        {customArray.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            Adicione valores para construir a árvore AVL
          </div>
        ) : (
          <svg width="100%" height="500" viewBox="0 0 1000 500">
            {renderNode(tree.root, 500, 40, 200)}
          </svg>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-emerald-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-emerald-800 mb-1">
            Altura da Árvore
          </p>
          <p className="text-2xl font-bold text-emerald-600">
            {tree.getHeight(tree.root)}
          </p>
        </div>
        <div className="bg-teal-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-teal-800 mb-1">
            Total de Nós
          </p>
          <p className="text-2xl font-bold text-teal-600">
            {customArray.length}
          </p>
        </div>
        <div className="bg-cyan-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-cyan-800 mb-1">
            Balanceamento
          </p>
          <p className="text-2xl font-bold text-cyan-600">
            {Math.abs(tree.getBalance(tree.root)) <= 1 ? "✓ OK" : "✗ Erro"}
          </p>
        </div>
      </div>
    </div>
  );
}
