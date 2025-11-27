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
      "Qual é a complexidade de tempo esperada para busca em uma Skip List?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    correctAnswer: 1,
    explanation:
      "Skip Lists têm complexidade O(log n) esperada para busca, graças aos múltiplos níveis que permitem 'pular' elementos.",
  },
  {
    id: 2,
    question: "Como é determinada a altura de um nó em uma Skip List?",
    options: [
      "Sempre máxima",
      "Aleatoriamente durante inserção",
      "Baseado no valor",
      "Por rotações",
    ],
    correctAnswer: 1,
    explanation:
      "A altura de cada nó é determinada aleatoriamente durante a inserção, usando uma probabilidade p (geralmente 0.5) para cada nível adicional.",
  },
  {
    id: 3,
    question: "Qual é a principal vantagem de Skip Lists sobre árvores AVL?",
    options: [
      "Complexidade garantida",
      "Menos memória",
      "Implementação mais simples",
      "Busca mais rápida",
    ],
    correctAnswer: 2,
    explanation:
      "A principal vantagem é a simplicidade de implementação. Skip Lists não precisam de rotações complexas e são muito mais fáceis de implementar e manter.",
  },
  {
    id: 4,
    question: "Qual sistema famoso usa Skip Lists internamente?",
    options: ["MySQL", "Redis", "PostgreSQL", "MongoDB"],
    correctAnswer: 1,
    explanation:
      "Redis usa Skip Lists para implementar Sorted Sets, aproveitando sua eficiência em operações de range e simplicidade de implementação.",
  },
  {
    id: 5,
    question: "Qual é o valor típico da probabilidade p em Skip Lists?",
    options: ["0.25", "0.5", "0.75", "1.0"],
    correctAnswer: 1,
    explanation:
      "O valor típico de p é 0.5, o que significa que cada nó tem 50% de chance de estar em cada nível adicional. Isso resulta em bom balanceamento esperado.",
  },
  {
    id: 6,
    question: "Por que Skip Lists são boas para implementações concorrentes?",
    options: [
      "São thread-safe por padrão",
      "Permitem implementações lock-free simples",
      "Não precisam de sincronização",
      "Usam menos memória",
    ],
    correctAnswer: 1,
    explanation:
      "Skip Lists facilitam implementações lock-free porque as modificações são mais localizadas e não requerem reestruturações globais como em árvores balanceadas.",
  },
  {
    id: 7,
    question: "Qual é a desvantagem principal das Skip Lists?",
    options: [
      "Busca muito lenta",
      "Impossível implementar",
      "Performance não é garantida (probabilística)",
      "Não suporta inserções",
    ],
    correctAnswer: 2,
    explanation:
      "A principal desvantagem é que a performance é esperada (probabilística), não garantida. Em casos raros de má sorte, pode degradar para O(n), diferente de árvores balanceadas que garantem O(log n).",
  },
];

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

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
  };

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  if (quizFinished) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="w-full max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-2xl p-8 text-center">
          <Trophy className="mx-auto mb-4 text-yellow-500" size={80} />
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Quiz Concluído!
          </h2>
          <p className="text-6xl font-bold mb-4 text-amber-600">
            {score}/{questions.length}
          </p>
          <p className="text-2xl mb-6 text-gray-600">
            {percentage >= 70
              ? "🎉 Excelente! Você domina Skip Lists!"
              : percentage >= 50
              ? "👍 Bom trabalho! Continue estudando."
              : "📚 Continue praticando para melhorar!"}
          </p>
          <button
            onClick={handleRestart}
            className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Refazer Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Quiz - Skip Lists
          </h2>
          <span className="text-lg font-semibold text-gray-600">
            {currentQuestion + 1}/{questions.length}
          </span>
        </div>

        <div className="mb-8">
          <div className="bg-gray-200 h-3 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full transition-all duration-300"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <h3 className="text-2xl font-semibold mb-6 text-gray-800">
          {question.question}
        </h3>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={showExplanation}
              className={`w-full p-4 text-left rounded-lg font-semibold transition-all transform hover:scale-[1.02] ${
                selectedAnswer === index
                  ? showExplanation
                    ? index === question.correctAnswer
                      ? "bg-green-100 border-2 border-green-500"
                      : "bg-red-100 border-2 border-red-500"
                    : "bg-amber-100 border-2 border-amber-500"
                  : "bg-gray-50 border-2 border-gray-200 hover:border-amber-300"
              } ${showExplanation ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {showExplanation && index === question.correctAnswer && (
                  <CheckCircle2 className="text-green-600" size={24} />
                )}
                {showExplanation &&
                  selectedAnswer === index &&
                  index !== question.correctAnswer && (
                    <XCircle className="text-red-600" size={24} />
                  )}
              </div>
            </button>
          ))}
        </div>

        {showExplanation && (
          <div
            className={`p-6 rounded-lg mb-6 ${
              isCorrect ? "bg-green-50" : "bg-red-50"
            }`}
          >
            <p className="font-semibold text-lg mb-2">
              {isCorrect ? "✅ Correto!" : "❌ Incorreto"}
            </p>
            <p className="text-gray-700">{question.explanation}</p>
          </div>
        )}

        <div className="flex gap-4">
          {!showExplanation ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="flex-1 py-4 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex-1 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              {currentQuestion < questions.length - 1
                ? "Próxima Pergunta →"
                : "Ver Resultado"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
