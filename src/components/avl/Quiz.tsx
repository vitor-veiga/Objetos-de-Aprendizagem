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
      "Qual é o fator de balanceamento máximo permitido em uma árvore AVL?",
    options: ["0", "±1", "±2", "Ilimitado"],
    correctAnswer: 1,
    explanation:
      "Em árvores AVL, o fator de balanceamento (diferença entre alturas das subárvores) deve ser no máximo ±1 para qualquer nó.",
  },
  {
    id: 2,
    question: "Qual é a complexidade de tempo para busca em uma árvore AVL?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    correctAnswer: 1,
    explanation:
      "A busca em árvore AVL é sempre O(log n) devido ao balanceamento garantido, que mantém a altura logarítmica.",
  },
  {
    id: 3,
    question: "Quando uma árvore AVL precisa de rotação?",
    options: [
      "Após toda inserção",
      "Quando o fator de balanceamento excede ±1",
      "Apenas em remoções",
      "Nunca",
    ],
    correctAnswer: 1,
    explanation:
      "Rotações são necessárias quando o fator de balanceamento de algum nó excede ±1 após uma inserção ou remoção.",
  },
  {
    id: 4,
    question: "Quantos tipos de rotação existem em árvores AVL?",
    options: ["1", "2", "3", "4"],
    correctAnswer: 3,
    explanation:
      "Existem 4 tipos: Rotação Simples à Direita, Rotação Simples à Esquerda, Rotação Dupla Esquerda-Direita e Rotação Dupla Direita-Esquerda.",
  },
  {
    id: 5,
    question: "Qual estrutura tem busca mais rápida: AVL ou Red-Black?",
    options: ["AVL", "Red-Black", "Ambas iguais", "Depende do caso"],
    correctAnswer: 0,
    explanation:
      "AVL tem buscas ligeiramente mais rápidas pois mantém balanceamento mais rígido, resultando em árvores com menor altura.",
  },
  {
    id: 6,
    question:
      "O que acontece se inserirmos valores em ordem crescente em uma AVL?",
    options: [
      "Vira uma lista ligada",
      "Permanece balanceada",
      "Causa erro",
      "Fica desbalanceada",
    ],
    correctAnswer: 1,
    explanation:
      "Diferente de BST simples, a árvore AVL permanece balanceada através de rotações automáticas, mesmo com inserções ordenadas.",
  },
  {
    id: 7,
    question: "Qual é a desvantagem principal das árvores AVL?",
    options: [
      "Buscas lentas",
      "Uso excessivo de memória",
      "Rotações frequentes em inserções",
      "Não permite duplicatas",
    ],
    correctAnswer: 2,
    explanation:
      "AVL pode requerer mais rotações que outras árvores balanceadas (como Red-Black) devido ao balanceamento mais rígido, tornando inserções mais custosas.",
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
          <p className="text-6xl font-bold mb-4 text-emerald-600">
            {score}/{questions.length}
          </p>
          <p className="text-2xl mb-6 text-gray-600">
            {percentage >= 70
              ? "🎉 Excelente! Você domina AVL!"
              : percentage >= 50
              ? "👍 Bom trabalho! Continue estudando."
              : "📚 Continue praticando para melhorar!"}
          </p>
          <button
            onClick={handleRestart}
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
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
            Quiz - Árvores AVL
          </h2>
          <span className="text-lg font-semibold text-gray-600">
            {currentQuestion + 1}/{questions.length}
          </span>
        </div>

        <div className="mb-8">
          <div className="bg-gray-200 h-3 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-300"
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
                    : "bg-emerald-100 border-2 border-emerald-500"
                  : "bg-gray-50 border-2 border-gray-200 hover:border-emerald-300"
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
              className="flex-1 py-4 bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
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
