import Footer from "../../common/Footer";
import Content from "./Content";
import { useEffect } from "react";

export default function Title() {
  useEffect(() => {
    document.title = "Objetos de aprendizagem - Busca Linear";
  }, []);

  return (
    <>
      <div
        className="
    bg-linear-to-br from-gray-50 via-purple-50 to-indigo-100"
      >
        <div className="border-t-2 border-gray-100 mb-5" />
        <div className="flex flex-col justify-center items-center h-32 w-full">
          <h1 className="text-2xl md:text-3xl 2xl:text-5xl font-bold mb-1 p-3 2xl:mt-0 mt-4 text-center bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Objetos de aprendizagem - Busca Linear
          </h1>
          <h2 className="text-sm md:text-lg 2xl:text-xl text-gray-700 text-center">
            Feito por{" "}
            <strong className="text-purple-600">Vitor Cristian da Veiga</strong>
          </h2>
        </div>
        <Content></Content>
      </div>
      <Footer></Footer>
    </>
  );
}
