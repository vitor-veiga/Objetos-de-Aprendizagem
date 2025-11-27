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
    question: "Qual é a complexidade de tempo da busca linear no pior caso?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctAnswer: 2,
    explanation:
      "No pior caso, a busca linear precisa percorrer todos os n elementos do array, resultando em complexidade O(n).",
  },
  {
    id: 2,
    question: "Quando a busca linear é mais eficiente que a busca binária?",
    options: [
      "Quando o array está ordenado",
      "Quando o array não está ordenado",
      "Quando o array tem muitos elementos",
      "Nunca é mais eficiente",
    ],
    correctAnswer: 1,
    explanation:
      "A busca linear funciona em qualquer array, enquanto a busca binária requer um array ordenado. Para arrays não ordenados, a busca linear é a única opção.",
  },
  {
    id: 3,
    question: "Qual é o melhor caso da busca linear?",
    options: [
      "Quando o elemento está no final",
      "Quando o elemento está no meio",
      "Quando o elemento está no início",
      "Quando o elemento não existe",
    ],
    correctAnswer: 2,
    explanation:
      "O melhor caso ocorre quando o elemento buscado está na primeira posição, exigindo apenas 1 comparação - complexidade O(1).",
  },
  {
    id: 4,
    question:
      "Quantas comparações são necessárias, em média, para encontrar um elemento em um array de 100 elementos usando busca linear?",
    options: ["10", "25", "50", "100"],
    correctAnswer: 2,
    explanation:
      "Em média, a busca linear precisa percorrer metade do array, então para 100 elementos seriam aproximadamente 50 comparações.",
  },
  {
    id: 5,
    question: "A busca linear pode ser usada em listas encadeadas?",
    options: [
      "Não, apenas em arrays",
      "Sim, mas é menos eficiente",
      "Sim, funciona perfeitamente",
      "Apenas em listas duplamente encadeadas",
    ],
    correctAnswer: 2,
    explanation:
      "A busca linear funciona perfeitamente em listas encadeadas, pois não requer acesso aleatório aos elementos - basta percorrer sequencialmente.",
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
            <p className="text-6xl font-bold text-purple-600 mb-2">
              {score}/{questions.length}
            </p>
            <p className="text-2xl text-gray-600">
              {percentage.toFixed(2)}% de acertos
            </p>
          </div>

          <div className="bg-linear-to-r from-purple-50 to-blue-50 rounded-lg p-6 mb-8">
            <p className="text-xl font-semibold text-gray-800">
              {percentage >= 80
                ? "🎉 Excelente! Você domina a busca linear!"
                : percentage >= 60
                ? "👍 Bom trabalho! Continue praticando!"
                : "📚 Continue estudando! Revise o conteúdo e tente novamente!"}
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-4 bg-linear-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white text-xl rounded-lg font-semibold transition-all! transform hover:scale-105 shadow-lg"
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
            Quiz - Busca Linear
          </h2>
          <div className="text-right">
            <p className="text-sm text-gray-600">
              Pergunta {currentQuestion + 1} de {questions.length}
            </p>
            <p className="text-sm sm:text-lg font-bold text-purple-600">
              Pontuação: {score}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
          <div
            className="bg-linear-to-r from-purple-500 to-indigo-600 h-3 rounded-full transition-all! duration-500"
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
                  w-full p-4 text-left rounded-lg font-semibold transition-all! transform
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
              className="px-8 py-3 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all! transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-lg font-semibold transition-all! transform hover:scale-105 shadow-lg"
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
              className={`w-3 h-3 rounded-full transition-all! ${
                index === currentQuestion
                  ? "bg-purple-600 scale-125"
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
