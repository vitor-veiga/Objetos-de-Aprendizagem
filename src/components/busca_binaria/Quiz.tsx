import { useState } from "react";
import { CheckCircle2, XCircle, Trophy } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "Qual é a complexidade de tempo da busca binária no pior caso?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    correctAnswer: 1,
    explanation:
      "A busca binária divide o array pela metade a cada iteração, resultando em complexidade O(log n) mesmo no pior caso.",
  },
  {
    id: 2,
    question: "Qual é o requisito OBRIGATÓRIO para usar busca binária?",
    options: [
      "O array deve ser pequeno",
      "O array deve estar ordenado",
      "O array deve ter números únicos",
      "O array deve ser do tipo numérico",
    ],
    correctAnswer: 1,
    explanation:
      "A busca binária REQUER que o array esteja ordenado para funcionar corretamente, pois ela depende da ordenação para decidir qual metade do array descartar.",
  },
  {
    id: 3,
    question:
      "Quantas comparações, no máximo, são necessárias para buscar em um array de 1.000 elementos com busca binária?",
    options: ["10", "50", "100", "500"],
    correctAnswer: 0,
    explanation:
      "Com busca binária em 1.000 elementos, precisamos de no máximo ~10 comparações (log₂(1000) ≈ 10), pois dividimos o array pela metade a cada passo.",
  },
  {
    id: 4,
    question:
      "O que acontece se tentarmos usar busca binária em um array NÃO ordenado?",
    options: [
      "Funciona normalmente, mas mais lento",
      "Retorna um erro",
      "Pode retornar um resultado incorreto",
      "Ordena o array automaticamente",
    ],
    correctAnswer: 2,
    explanation:
      "Se o array não estiver ordenado, a busca binária pode retornar um resultado incorreto ou não encontrar um elemento que existe, pois o algoritmo assume que o array está ordenado.",
  },
  {
    id: 5,
    question: "Qual das seguintes situações é IDEAL para usar busca binária?",
    options: [
      "Lista de 10 elementos não ordenados",
      "Lista de 1 milhão de elementos ordenados",
      "Lista que muda frequentemente",
      "Lista encadeada simples",
    ],
    correctAnswer: 1,
    explanation:
      "Busca binária é ideal para grandes conjuntos de dados ordenados onde faremos múltiplas buscas. Com 1 milhão de elementos, a busca binária precisa de apenas ~20 comparações!",
  },
  {
    id: 6,
    question:
      "Na busca binária, o que fazemos quando o elemento do meio é MENOR que o valor buscado?",
    options: [
      "Buscamos na metade esquerda",
      "Buscamos na metade direita",
      "Retornamos -1",
      "Continuamos do início",
    ],
    correctAnswer: 1,
    explanation:
      "Se o elemento do meio é menor que o valor buscado, sabemos que o valor (se existir) está na metade direita do array, pois o array está ordenado.",
  },
  {
    id: 7,
    question:
      "Comparando busca binária com busca linear, qual afirmação é VERDADEIRA?",
    options: [
      "Busca binária é sempre melhor",
      "Busca linear é sempre melhor",
      "Busca binária é melhor para arrays grandes ordenados",
      "Ambas têm a mesma complexidade",
    ],
    correctAnswer: 2,
    explanation:
      "Busca binária (O(log n)) é significativamente mais eficiente que busca linear (O(n)) para arrays grandes, mas REQUER que o array esteja ordenado.",
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(
    Array(questions.length).fill(false)
  );

  const handleAnswerSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    setShowExplanation(true);

    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    const newAnswered = [...answeredQuestions];
    newAnswered[currentQuestion] = true;
    setAnsweredQuestions(newAnswered);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizFinished(false);
    setAnsweredQuestions(Array(questions.length).fill(false));
  };

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  if (quizFinished) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="w-full max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-2xl p-8 text-center">
          <Trophy className="w-24 h-24 mx-auto mb-6 text-yellow-500" />
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Quiz Concluído!
          </h2>

          <div className="my-8">
            <p className="text-6xl font-bold text-blue-600 mb-2">
              {score}/{questions.length}
            </p>
            <p className="text-2xl text-gray-600">
              {percentage.toFixed(2)}% de acertos
            </p>
          </div>

          <div className="bg-linear-to-r from-blue-50 to-cyan-50 rounded-lg p-6 mb-8">
            <p className="text-xl font-semibold text-gray-800">
              {percentage >= 80
                ? "🎉 Excelente! Você domina a busca binária!"
                : percentage >= 60
                ? "👍 Bom trabalho! Continue praticando!"
                : "📚 Continue estudando! Revise o conteúdo e tente novamente!"}
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-4 bg-linear-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white text-xl rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl sm:text-3xl font-bold text-gray-800">
            Quiz - Busca Binária
          </h2>
          <div className="text-right">
            <p className="text-sm text-gray-600">
              Pergunta {currentQuestion + 1} de {questions.length}
            </p>
            <p className="text-sm sm:text-lg font-bold text-blue-600">
              Pontuação: {score}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
          <div
            className="bg-linear-to-r from-blue-500 to-cyan-600 h-3 rounded-full transition-all duration-500"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            {question.question}
          </h3>

          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showExplanation}
                className={`
                  w-full p-4 text-left rounded-lg font-semibold transition-all transform
                  ${
                    selectedAnswer === index && !showExplanation
                      ? "bg-blue-500 text-white scale-105 shadow-lg"
                      : showExplanation && index === question.correctAnswer
                      ? "bg-green-500 text-white scale-105 shadow-lg"
                      : showExplanation &&
                        selectedAnswer === index &&
                        !isCorrect
                      ? "bg-red-500 text-white"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-800"
                  }
                  ${
                    showExplanation
                      ? "cursor-not-allowed"
                      : "hover:scale-102 cursor-pointer"
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showExplanation && index === question.correctAnswer && (
                    <CheckCircle2 className="text-white" size={24} />
                  )}
                  {showExplanation &&
                    selectedAnswer === index &&
                    !isCorrect && <XCircle className="text-white" size={24} />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div
            className={`p-6 rounded-lg mb-6 ${
              isCorrect
                ? "bg-green-50 border-2 border-green-500"
                : "bg-red-50 border-2 border-red-500"
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="text-green-600" size={28} />
                  <h4 className="text-xl font-bold text-green-800">Correto!</h4>
                </>
              ) : (
                <>
                  <XCircle className="text-red-600" size={28} />
                  <h4 className="text-xl font-bold text-red-800">Incorreto!</h4>
                </>
              )}
            </div>
            <p className="text-gray-700">{question.explanation}</p>
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-between">
          {!showExplanation ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="px-8 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              {currentQuestion < questions.length - 1
                ? "Próxima Pergunta"
                : "Ver Resultado"}
            </button>
          )}
        </div>

        {/* Question Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentQuestion
                  ? "bg-blue-600 scale-125"
                  : answeredQuestions[index]
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
