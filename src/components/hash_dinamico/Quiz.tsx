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
    question: "Por que o hash dinâmico usa rehashing?",
    options: [
      "Para corrigir erros na função hash",
      "Para manter o fator de carga baixo",
      "Para ordenar os elementos",
      "Para economizar memória inicial",
    ],
    correctAnswer: 1,
    explanation:
      "Rehashing mantém o fator de carga (α) baixo, garantindo operações O(1) constantes mesmo com crescimento de dados.",
  },
  {
    id: 2,
    question: "Qual é o custo de tempo de um rehash completo?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctAnswer: 2,
    explanation:
      "Rehash precisa reinserir todos os n elementos na nova tabela, custando O(n). Porém, o custo amortizado por inserção é O(1).",
  },
  {
    id: 3,
    question: "Qual fator de carga geralmente dispara o rehashing?",
    options: ["α > 0.5", "α > 0.75", "α > 0.9", "α = 1.0"],
    correctAnswer: 1,
    explanation:
      "Tipicamente α > 0.75 dispara rehash. Java HashMap usa 0.75, Python dict usa ~0.66. Isso mantém boa performance.",
  },
  {
    id: 4,
    question: "Por que o custo amortizado de inserção com rehash é O(1)?",
    options: [
      "Porque rehash é rápido",
      "Porque rehash é raro e custo é distribuído",
      "Porque não há rehash na prática",
      "Porque usa duas tabelas",
    ],
    correctAnswer: 1,
    explanation:
      "Rehash ocorre raramente (log n vezes) e o custo O(n) é distribuído por todas as n inserções, resultando em O(1) amortizado.",
  },
  {
    id: 5,
    question: "Qual estratégia de crescimento é mais comum?",
    options: [
      "Adicionar 100 posições",
      "Multiplicar por 1.5",
      "Duplicar o tamanho",
      "Usar próximo número primo",
    ],
    correctAnswer: 2,
    explanation:
      "Duplicar (2×) é mais comum: simples e eficiente. Alguns usam próximo primo (2× ≈ primo) para melhor distribuição.",
  },
  {
    id: 6,
    question: "Qual problema o rehashing incremental (Redis) resolve?",
    options: [
      "Economiza memória",
      "Evita pausas longas",
      "Melhora a função hash",
      "Reduz colisões",
    ],
    correctAnswer: 1,
    explanation:
      "Rehashing incremental move poucos elementos por vez, evitando pausas longas que bloqueariam o servidor.",
  },
  {
    id: 7,
    question: "Quando uma tabela hash dinâmica deve encolher?",
    options: [
      "Nunca encolhe",
      "Quando α < 0.25",
      "Quando α < 0.5",
      "Quando está vazia",
    ],
    correctAnswer: 1,
    explanation:
      "Para economizar memória, a tabela pode encolher quando α < 0.25, indicando subutilização significativa.",
  },
  {
    id: 8,
    question:
      "Qual é a desvantagem do hash dinâmico para aplicações de tempo real?",
    options: [
      "Usa muita memória",
      "É lento sempre",
      "Pausas imprevisíveis no rehash",
      "Não funciona com threads",
    ],
    correctAnswer: 2,
    explanation:
      "Em tempo real estrito, pausas durante rehash podem ser inaceitáveis. Soluções: rehash incremental ou hash estático.",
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
            <p className="text-6xl font-bold text-indigo-600 mb-2">
              {score}/{questions.length}
            </p>
            <p className="text-2xl text-gray-600">{percentage}% de acertos</p>
          </div>

          <div className="bg-linear-to-r from-indigo-50 to-purple-50 rounded-lg p-6 mb-8">
            <p className="text-xl font-semibold text-gray-800">
              {percentage >= 80
                ? "🎉 Excelente! Você domina hash dinâmico!"
                : percentage >= 60
                ? "👍 Bom trabalho! Continue praticando!"
                : "📚 Continue estudando! Revise o conteúdo e tente novamente!"}
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-4 bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xl rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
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
          <h2 className="text-lg sm:text-3xl font-bold text-gray-800">
            Quiz - Hash Dinâmico (Rehashing)
          </h2>
          <div className="text-right">
            <p className="text-sm text-gray-600">
              Pergunta {currentQuestion + 1} de {questions.length}
            </p>
            <p className="text-sm sm:text-lg font-bold text-indigo-600">
              Pontuação: {score}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
          <div
            className="bg-linear-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-500"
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
                      ? "bg-indigo-500 text-white scale-105 shadow-lg"
                      : showExplanation && index === question.correctAnswer
                      ? "bg-green-600 text-white scale-105 shadow-lg"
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
              className="px-8 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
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
                  ? "bg-indigo-600 scale-125"
                  : answeredQuestions[index]
                  ? "bg-purple-500"
                  : "bg-gray-300"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
