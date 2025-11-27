import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  Code2,
  Home,
  Search,
  Binary,
  Hash,
  Grid3x3,
  Repeat,
  Menu,
  X,
  TreeDeciduous,
  Layers,
  Database,
  GitBranch,
} from "lucide-react";

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/busca_linear", label: "Busca Linear", icon: Search },
    { path: "/busca_binaria", label: "Busca Binária", icon: Binary },
    { path: "/hash_encadeado", label: "Hash Encadeado", icon: Hash },
    { path: "/hash_aberto", label: "Hash Aberto", icon: Grid3x3 },
    { path: "/hash_dinamico", label: "Hash Dinâmico", icon: Repeat },
    { path: "/avl", label: "Árvores AVL", icon: TreeDeciduous },
    { path: "/red_black", label: "Árvores Red-Black", icon: GitBranch },
    { path: "/arvore_b", label: "Árvores B e B+", icon: Database },
    { path: "/skip_list", label: "Skip Lists", icon: Layers },
  ];

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-380 mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavigate("/")}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent hidden md:block hover:cursor-pointer">
                Objetos de Aprendizagem
              </span>
            </button>
          </div>
          {/* Mobile/Tablet Navigation - Icons Only */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavigate(item.path)}
                  title={item.label}
                  className={`flex items-center justify-center p-3 rounded-lg font-medium transition-all duration-200 hover:cursor-pointer ${
                    isActive(item.path)
                      ? "bg-blue-100 text-blue-600"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </button>
              );
            })}
          </div>

          {/* Hamburger Menu Button (Mobile) */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-16 bg-white border-b border-gray-200 shadow-lg animate-in slide-in-from-top">
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavigate(item.path)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                      isActive(item.path)
                        ? "bg-blue-100 text-blue-600"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
