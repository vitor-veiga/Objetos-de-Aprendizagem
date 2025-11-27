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
    question:
      "Qual é a principal vantagem do endereçamento aberto sobre o encadeamento?",
    options: [
      "Mais rápido sempre",
      "Não usa memória extra para ponteiros",
      "Não tem colisões",
      "Permite α > 1",
    ],
    correctAnswer: 1,
    explanation:
      "O endereçamento aberto armazena tudo no array, não precisa de ponteiros para listas ligadas.",
  },
  {
    id: 2,
    question: "O que é clustering primário?",
    options: [
      "Erro na função hash",
      "Agrupamento de elementos na tabela",
      "Tabela cheia",
      "Colisão infinita",
    ],
    correctAnswer: 1,
    explanation:
      "Clustering primário ocorre quando elementos se agrupam em sequências longas, comum na sondagem linear.",
  },
  {
    id: 3,
    question: "Qual o fator de carga ideal para endereçamento aberto?",
    options: ["α ≤ 0.5", "α ≤ 0.7", "α ≤ 1.0", "Qualquer valor"],
    correctAnswer: 1,
    explanation:
      "Para manter boa performance, α deve ser ≤ 0.7. Acima disso, aumenta muito o número de sondagens.",
  },
  {
    id: 4,
    question: "Como funciona a sondagem linear?",
    options: [
      "(h + i²) mod m",
      "(h + i) mod m",
      "(h₁ + i·h₂) mod m",
      "h mod (m + i)",
    ],
    correctAnswer: 1,
    explanation:
      "Sondagem linear verifica posições sequencialmente: (hash + i) mod tableSize.",
  },
  {
    id: 5,
    question: "Qual método de sondagem tem melhor distribuição?",
    options: ["Linear", "Quadrática", "Hash Duplo", "Todas são iguais"],
    correctAnswer: 2,
    explanation:
      "Hash duplo usa duas funções hash, eliminando clustering primário e secundário.",
  },
  {
    id: 6,
    question: "O que acontece quando a tabela fica cheia (α = 1)?",
    options: [
      "Funciona normalmente",
      "Não pode inserir mais elementos",
      "Usa encadeamento automaticamente",
      "Cria nova tabela automaticamente",
    ],
    correctAnswer: 1,
    explanation:
      "Com α = 1, todas as posições estão ocupadas e não é possível inserir novos elementos sem redimensionar.",
  },
  {
    id: 7,
    question: "Por que remoção é complexa no endereçamento aberto?",
    options: [
      "É impossível remover",
      "Precisa mover todos os elementos",
      "Pode quebrar cadeias de sondagem",
      "Não é complexa",
    ],
    correctAnswer: 2,
    explanation:
      "Remover um elemento pode quebrar a cadeia de sondagem de outros elementos. Precisa usar lazy deletion (marcadores).",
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
            <p className="text-6xl font-bold text-orange-600 mb-2">
              {score}/{questions.length}
            </p>
            <p className="text-2xl text-gray-600">{percentage}% de acertos</p>
          </div>

          <div className="bg-linear-to-r from-orange-50 to-amber-50 rounded-lg p-6 mb-8">
            <p className="text-xl font-semibold text-gray-800">
              {percentage >= 80
                ? "🎉 Excelente! Você domina endereçamento aberto!"
                : percentage >= 60
                ? "👍 Bom trabalho! Continue praticando!"
                : "📚 Continue estudando! Revise o conteúdo e tente novamente!"}
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-4 bg-linear-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-xl rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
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
            Quiz - Hash com Endereçamento Aberto
          </h2>
          <div className="text-right">
            <p className="text-sm text-gray-600">
              Pergunta {currentQuestion + 1} de {questions.length}
            </p>
            <p className="text-sm sm:text-lg font-bold text-orange-600">
              Pontuação: {score}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
          <div
            className="bg-linear-to-r from-orange-500 to-amber-600 h-3 rounded-full transition-all duration-500"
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
                      ? "bg-orange-500 text-white scale-105 shadow-lg"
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
              className="px-8 py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-linear-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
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
                  ? "bg-orange-600 scale-125"
                  : answeredQuestions[index]
                  ? "bg-amber-500"
                  : "bg-gray-300"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
