import {
  Search,
  Binary,
  Hash,
  Grid3x3,
  Repeat,
  TreeDeciduous,
  GitBranch,
  Database,
  Layers,
} from "lucide-react";

const topics = [
  {
    id: "busca_linear",
    title: "Busca Linear",
    description:
      "Aprenda o algoritmo fundamental de busca sequencial em arrays e listas.",
    icon: Search,
    color: "from-purple-500 to-pink-500",
    path: "/busca_linear",
  },
  {
    id: "busca_binaria",
    title: "Busca Binária",
    description:
      "Domine a eficiente técnica de busca em listas ordenadas com busca binária.",
    icon: Binary,
    color: "from-blue-500 to-cyan-500",
    path: "/busca_binaria",
  },
  {
    id: "hash_encadeada",
    title: "Hash Encadeado",
    description:
      "Explore tabelas hash com tratamento de colisões por encadeamento e operações O(1).",
    icon: Hash,
    color: "from-green-500 to-emerald-500",
    path: "/hash_encadeado",
  },
  {
    id: "hash_aberto",
    title: "Hash com Endereçamento Aberto",
    description:
      "Descubra como resolver colisões usando sondagem linear e quadrática em tabelas hash.",
    icon: Grid3x3,
    color: "from-orange-500 to-amber-500",
    path: "/hash_aberto",
  },
  {
    id: "hash_dinamico",
    title: "Hash Dinâmico (Rehashing)",
    description:
      "Aprenda como tabelas hash crescem dinamicamente usando rehashing para manter eficiência.",
    icon: Repeat,
    color: "from-indigo-500 to-purple-500",
    path: "/hash_dinamico",
  },
  {
    id: "avl",
    title: "Árvores AVL",
    description:
      "Domine árvores binárias auto-balanceadas com rotações automáticas e O(log n) garantido.",
    icon: TreeDeciduous,
    color: "from-emerald-500 to-teal-500",
    path: "/avl",
  },
  {
    id: "red_black",
    title: "Árvores Red-Black",
    description:
      "Explore árvores balanceadas com coloração de nós, usadas em bibliotecas padrão.",
    icon: GitBranch,
    color: "from-red-500 to-rose-500",
    path: "/red_black",
  },
  {
    id: "arvore_b",
    title: "Árvores B e B+",
    description:
      "Aprenda estruturas otimizadas para discos usadas em bancos de dados e sistemas de arquivos.",
    icon: Database,
    color: "from-indigo-500 to-purple-500",
    path: "/arvore_b",
  },
  {
    id: "skip_list",
    title: "Skip Lists",
    description:
      "Descubra estruturas probabilísticas que combinam simplicidade com O(log n) esperado.",
    icon: Layers,
    color: "from-amber-500 to-yellow-500",
    path: "/skip_list",
  },
];

export default topics;
