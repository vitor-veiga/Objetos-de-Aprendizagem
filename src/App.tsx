import NavBar from "./common/NavBar";
import Title from "./components/busca _linear/Title";
import BinaryTitle from "./components/busca_binaria/Title";
import HashTitle from "./components/hash_encadeado/Title";
import HashAbertoTitle from "./components/hash_aberto/Title";
import HashDinamicoTitle from "./components/hash_dinamico/Title";
import AVLTitle from "./components/avl/Title";
import RedBlackTitle from "./components/red_black/Title";
import ArvoreBTitle from "./components/arvore_b/Title";
import SkipListTitle from "./components/skip_list/Title";
import InitialContainer from "./components/pagina_inicial/InitialContainer";

import { useRoutes } from "react-router-dom";

function AppRoutes() {
  return useRoutes([
    { path: "/", element: <InitialContainer /> },
    { path: "/busca_linear", element: <Title /> },
    { path: "/busca_binaria", element: <BinaryTitle /> },
    { path: "/hash_encadeado", element: <HashTitle /> },
    { path: "/hash_aberto", element: <HashAbertoTitle /> },
    { path: "/hash_dinamico", element: <HashDinamicoTitle /> },
    { path: "/avl", element: <AVLTitle /> },
    { path: "/red_black", element: <RedBlackTitle /> },
    { path: "/arvore_b", element: <ArvoreBTitle /> },
    { path: "/skip_list", element: <SkipListTitle /> },
  ]);
}

export default function App() {
  return (
    <>
      <NavBar />
      <AppRoutes />
    </>
  );
}
