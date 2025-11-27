import { useEffect } from "react";
import Footer from "../../common/Footer";
import Content from "./Content.tsx";

export default function Title() {
  useEffect(() => {
    document.title = "Objetos de aprendizagem - Árvores B e B+";
  }, []);

  return (
    <>
      <div className="bg-linear-to-br from-gray-50 via-indigo-50 to-purple-100">
        <div className="border-t-2 border-gray-100 mb-5" />
        <div className="flex flex-col justify-center items-center h-32 w-full">
          <h1 className="text-2xl md:text-3xl 2xl:text-5xl font-bold mb-1 p-3 2xl:mt-0 mt-4 text-center bg-linear-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Objetos de aprendizagem - Árvores B e B+
          </h1>
          <h2 className="text-sm md:text-lg 2xl:text-xl text-gray-700 text-center">
            Feito por{" "}
            <strong className="text-indigo-600">Vitor Cristian da Veiga</strong>
          </h2>
        </div>
        <Content></Content>
      </div>
      <Footer></Footer>
    </>
  );
}
