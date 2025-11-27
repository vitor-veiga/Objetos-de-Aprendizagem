import React, { useState } from "react";

interface SkipNode {
  value: number;
  forward: (SkipNode | null)[];
}

interface VisualizerProps {
  customArray: number[];
}

class SkipList {
  head: SkipNode;
  maxLevel: number = 4;
  p: number = 0.5;

  constructor() {
    this.head = {
      value: -Infinity,
      forward: Array(this.maxLevel).fill(null),
    };
  }

  randomLevel(): number {
    let level = 1;
    while (Math.random() < this.p && level < this.maxLevel) {
      level++;
    }
    return level;
  }

  insert(value: number): void {
    const update: (SkipNode | null)[] = Array(this.maxLevel).fill(null);
    let current = this.head;

    for (let i = this.maxLevel - 1; i >= 0; i--) {
      while (current.forward[i] && current.forward[i]!.value < value) {
        current = current.forward[i]!;
      }
      update[i] = current;
    }

    const level = this.randomLevel();
    const newNode: SkipNode = {
      value,
      forward: Array(this.maxLevel).fill(null),
    };

    for (let i = 0; i < level; i++) {
      newNode.forward[i] = update[i]!.forward[i];
      update[i]!.forward[i] = newNode;
    }
  }

  buildList(values: number[]): void {
    this.head.forward = Array(this.maxLevel).fill(null);
    for (const value of values) {
      this.insert(value);
    }
  }

  getMaxHeight(): number {
    let max = 0;
    let current = this.head.forward[0];
    while (current) {
      const height = current.forward.filter((f) => f !== null).length;
      max = Math.max(max, height);
      current = current.forward[0];
    }
    return max;
  }
}

export default function Visualizer({ customArray }: VisualizerProps) {
  const [skipList] = useState(() => new SkipList());

  if (customArray.length > 0) {
    skipList.buildList(customArray);
  }

  const renderSkipList = () => {
    const elements: React.JSX.Element[] = [];
    const nodeWidth = 60;
    const nodeHeight = 40;
    const horizontalGap = 20;
    const verticalGap = 50;
    const maxHeight = skipList.getMaxHeight();

    let xPos = 100;
    let current = skipList.head.forward[0];
    const nodePositions: { value: number; x: number; levels: number }[] = [];

    while (current) {
      const levels = current.forward.filter((f) => f !== null).length;
      nodePositions.push({ value: current.value, x: xPos, levels });
      xPos += nodeWidth + horizontalGap;
      current = current.forward[0];
    }

    // Desenhar conexões
    for (let level = 0; level < maxHeight; level++) {
      let curr = skipList.head;
      let startX = 50;

      while (curr.forward[level]) {
        const nextNode = curr.forward[level]!;
        const startPos = nodePositions.find((n) => n.value === curr.value);
        const endPos = nodePositions.find((n) => n.value === nextNode.value);

        if (!startPos && curr === skipList.head) {
          startX = 50;
        } else if (startPos) {
          startX = startPos.x + nodeWidth / 2;
        }

        const endX = endPos ? endPos.x + nodeWidth / 2 : startX;
        const y = verticalGap * (maxHeight - level) + nodeHeight / 2;

        elements.push(
          <line
            key={`line-${level}-${curr.value}-${nextNode.value}`}
            x1={startX}
            y1={y}
            x2={endX}
            y2={y}
            stroke="#f59e0b"
            strokeWidth="2"
            markerEnd="url(#arrowhead)"
          />
        );

        curr = nextNode;
      }
    }

    // Desenhar nós
    for (const pos of nodePositions) {
      for (let level = 0; level < pos.levels; level++) {
        const y = verticalGap * (maxHeight - level);
        const colors = ["#f59e0b", "#fbbf24", "#fcd34d", "#fde047"];

        elements.push(
          <g key={`node-${pos.value}-${level}`}>
            <rect
              x={pos.x}
              y={y}
              width={nodeWidth}
              height={nodeHeight}
              fill={colors[level % colors.length]}
              stroke="#d97706"
              strokeWidth="2"
              rx="5"
            />
            <text
              x={pos.x + nodeWidth / 2}
              y={y + nodeHeight / 2 + 5}
              textAnchor="middle"
              fill="white"
              fontSize="16"
              fontWeight="bold"
            >
              {pos.value}
            </text>
          </g>
        );
      }
    }

    // Labels de nível
    for (let level = 0; level < maxHeight; level++) {
      const y = verticalGap * (maxHeight - level) + nodeHeight / 2;
      elements.push(
        <text
          key={`level-${level}`}
          x={20}
          y={y + 5}
          fill="#6b7280"
          fontSize="14"
          fontWeight="bold"
        >
          L{level}
        </text>
      );
    }

    return elements;
  };

  const maxHeight = skipList.getMaxHeight();
  const svgHeight = Math.max(300, maxHeight * 50 + 100);

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-xl shadow-2xl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Visualizador de Skip List
      </h2>

      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-lg mb-6">
        <p className="text-amber-800 text-sm">
          <strong>Legenda:</strong> Cada cor representa um nível diferente. Nós
          mais altos aparecem em múltiplos níveis, criando "atalhos" para busca
          rápida.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 overflow-x-auto">
        {customArray.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            Adicione valores para construir a Skip List
          </div>
        ) : (
          <svg
            width="100%"
            height={svgHeight}
            viewBox={`0 0 ${Math.max(
              1000,
              customArray.length * 80 + 200
            )} ${svgHeight}`}
          >
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
              </marker>
            </defs>
            {renderSkipList()}
          </svg>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-amber-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-amber-800 mb-1">
            Níveis Máximos
          </p>
          <p className="text-2xl font-bold text-amber-600">{maxHeight}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-yellow-800 mb-1">
            Total de Nós
          </p>
          <p className="text-2xl font-bold text-yellow-600">
            {customArray.length}
          </p>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg">
          <p className="text-sm font-semibold text-orange-800 mb-1">
            Complexidade Busca
          </p>
          <p className="text-2xl font-bold text-orange-600">O(log n)</p>
        </div>
      </div>
    </div>
  );
}
