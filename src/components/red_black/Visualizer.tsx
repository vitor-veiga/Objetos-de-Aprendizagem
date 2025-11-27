import React, { useState } from "react";

interface RBNode {
  value: number;
  color: "red" | "black";
  left: RBNode | null;
  right: RBNode | null;
  parent: RBNode | null;
}

interface VisualizerProps {
  customArray: number[];
}

class RedBlackTree {
  root: RBNode | null = null;
  NIL: RBNode;

  constructor() {
    this.NIL = {
      value: 0,
      color: "black",
      left: null,
      right: null,
      parent: null,
    };
    this.root = this.NIL;
  }

  private rotateLeft(node: RBNode): void {
    const y = node.right!;
    node.right = y.left;

    if (y.left !== this.NIL) {
      y.left!.parent = node;
    }

    y.parent = node.parent;

    if (node.parent === null) {
      this.root = y;
    } else if (node === node.parent.left) {
      node.parent.left = y;
    } else {
      node.parent.right = y;
    }

    y.left = node;
    node.parent = y;
  }

  private rotateRight(node: RBNode): void {
    const y = node.left!;
    node.left = y.right;

    if (y.right !== this.NIL) {
      y.right!.parent = node;
    }

    y.parent = node.parent;

    if (node.parent === null) {
      this.root = y;
    } else if (node === node.parent.right) {
      node.parent.right = y;
    } else {
      node.parent.left = y;
    }

    y.right = node;
    node.parent = y;
  }

  private fixInsert(node: RBNode): void {
    while (node.parent && node.parent.color === "red") {
      if (node.parent === node.parent.parent?.left) {
        const uncle = node.parent.parent.right;

        if (uncle && uncle.color === "red") {
          node.parent.color = "black";
          uncle.color = "black";
          node.parent.parent.color = "red";
          node = node.parent.parent;
        } else {
          if (node === node.parent.right) {
            node = node.parent;
            this.rotateLeft(node);
          }

          node.parent!.color = "black";
          node.parent!.parent!.color = "red";
          this.rotateRight(node.parent!.parent!);
        }
      } else {
        const uncle = node.parent.parent?.left;

        if (uncle && uncle.color === "red") {
          node.parent.color = "black";
          uncle.color = "black";
          node.parent.parent!.color = "red";
          node = node.parent.parent!;
        } else {
          if (node === node.parent.left) {
            node = node.parent;
            this.rotateRight(node);
          }

          node.parent!.color = "black";
          node.parent!.parent!.color = "red";
          this.rotateLeft(node.parent!.parent!);
        }
      }

      if (node === this.root) {
        break;
      }
    }

    this.root!.color = "black";
  }

  insert(value: number): void {
    const newNode: RBNode = {
      value,
      color: "red",
      left: this.NIL,
      right: this.NIL,
      parent: null,
    };

    let parent: RBNode | null = null;
    let current = this.root;

    while (current !== this.NIL) {
      parent = current;
      if (newNode.value < current!.value) {
        current = current!.left;
      } else if (newNode.value > current!.value) {
        current = current!.right;
      } else {
        return; // Duplicate value
      }
    }

    newNode.parent = parent;

    if (parent === null) {
      this.root = newNode;
    } else if (newNode.value < parent.value) {
      parent.left = newNode;
    } else {
      parent.right = newNode;
    }

    if (newNode.parent === null) {
      newNode.color = "black";
      return;
    }

    if (newNode.parent.parent === null) {
      return;
    }

    this.fixInsert(newNode);
  }

  buildTree(values: number[]): void {
    this.root = this.NIL;
    for (const value of values) {
      this.insert(value);
    }
  }

  getHeight(node: RBNode | null): number {
    if (node === null || node === this.NIL) return 0;
    return 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
  }

  countNodes(node: RBNode | null): number {
    if (node === null || node === this.NIL) return 0;
    return 1 + this.countNodes(node.left) + this.countNodes(node.right);
  }

  isValid(node: RBNode | null = this.root): boolean {
    if (node === null || node === this.NIL) return true;
    if (node === this.root && node.color !== "black") return false;
    if (
      node.color === "red" &&
      ((node.left !== this.NIL && node.left!.color === "red") ||
        (node.right !== this.NIL && node.right!.color === "red"))
    ) {
      return false;
    }
    return this.isValid(node.left) && this.isValid(node.right);
  }
}

export default function Visualizer({ customArray }: VisualizerProps) {
  const [tree] = useState(() => new RedBlackTree());

  // Reconstruir árvore quando array mudar
  if (customArray.length > 0) {
    tree.buildTree(customArray);
  }

  const renderNode = (
    node: RBNode | null,
    x: number,
    y: number,
    offsetX: number
  ): React.ReactElement[] => {
    if (!node || node === tree.NIL) return [];

    const elements: React.ReactElement[] = [];

    // Linhas para filhos
    if (node.left && node.left !== tree.NIL) {
      elements.push(
        <line
          key={`line-left-${node.value}`}
          x1={x}
          y1={y}
          x2={x - offsetX}
          y2={y + 80}
          stroke={node.color === "red" ? "#ef4444" : "#1f2937"}
          strokeWidth="2"
        />
      );
      elements.push(...renderNode(node.left, x - offsetX, y + 80, offsetX / 2));
    }

    if (node.right && node.right !== tree.NIL) {
      elements.push(
        <line
          key={`line-right-${node.value}`}
          x1={x}
          y1={y}
          x2={x + offsetX}
          y2={y + 80}
          stroke={node.color === "red" ? "#ef4444" : "#1f2937"}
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
          fill={node.color === "red" ? "#ef4444" : "#1f2937"}
          stroke={node.color === "red" ? "#dc2626" : "#000000"}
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
          fill={node.color === "red" ? "#ef4444" : "#1f2937"}
          fontSize="12"
          fontWeight="bold"
        >
          {node.color === "red" ? "🔴" : "⚫"}
        </text>
      </g>
    );

    return elements;
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-2xl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Visualizador de Árvore Red-Black
      </h2>

      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg mb-6">
        <p className="text-red-800 text-sm">
          <strong>Legenda:</strong> 🔴 Vermelho = Nó Vermelho | ⚫ Preto = Nó
          Preto | Raiz sempre preta | Nós vermelhos não podem ter filhos
          vermelhos
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 overflow-x-auto">
        {customArray.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            Adicione valores para construir a árvore Red-Black
          </div>
        ) : (
          <svg width="100%" height="500" viewBox="0 0 1000 500">
            {renderNode(tree.root, 500, 40, 200)}
          </svg>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-red-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-red-800 mb-1">
            Altura da Árvore
          </p>
          <p className="text-2xl font-bold text-red-600">
            {tree.getHeight(tree.root)}
          </p>
        </div>
        <div className="bg-rose-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-rose-800 mb-1">
            Total de Nós
          </p>
          <p className="text-2xl font-bold text-rose-600">
            {tree.countNodes(tree.root)}
          </p>
        </div>
        <div className="bg-pink-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-pink-800 mb-1">
            Propriedades
          </p>
          <p className="text-2xl font-bold text-pink-600">
            {tree.isValid() ? "✓ Válida" : "✗ Inválida"}
          </p>
        </div>
      </div>
    </div>
  );
}
