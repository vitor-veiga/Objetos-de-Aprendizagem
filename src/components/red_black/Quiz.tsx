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
      "Qual é a propriedade fundamental de uma árvore Red-Black sobre a raiz?",
    options: [
      "A raiz pode ser vermelha ou preta",
      "A raiz é sempre vermelha",
      "A raiz é sempre preta",
      "A raiz não tem cor",
    ],
    correctAnswer: 2,
    explanation:
      "Uma das 5 propriedades fundamentais das árvores Red-Black é que a raiz deve sempre ser preta.",
  },
  {
    id: 2,
    question:
      "Quantas rotações, no máximo, são necessárias para inserção em uma Red-Black tree?",
    options: ["1", "2", "3", "log n"],
    correctAnswer: 1,
    explanation:
      "Uma das grandes vantagens das Red-Black trees é que inserções requerem no máximo 2 rotações, menos que AVL.",
  },
  {
    id: 3,
    question: "O que acontece se um nó vermelho tiver um filho vermelho?",
    options: [
      "É permitido normalmente",
      "Viola as propriedades Red-Black",
      "Causa rotação automática",
      "Transforma ambos em pretos",
    ],
    correctAnswer: 1,
    explanation:
      "Uma propriedade fundamental é que nós vermelhos não podem ter filhos vermelhos. Isso violaria as regras da árvore.",
  },
  {
    id: 4,
    question: "Qual é a altura máxima de uma Red-Black tree com n nós?",
    options: ["log n", "1.44 log n", "2 log(n+1)", "n"],
    correctAnswer: 2,
    explanation:
      "A altura máxima de uma Red-Black tree é 2 log(n+1), o que é maior que AVL (1.44 log n) mas ainda O(log n).",
  },
  {
    id: 5,
    question: "Qual biblioteca usa Red-Black trees internamente?",
    options: ["Python dict", "JavaScript Array", "C++ std::map", "Python list"],
    correctAnswer: 2,
    explanation:
      "C++ std::map e std::set usam Red-Black trees, assim como Java TreeMap e TreeSet.",
  },
  {
    id: 6,
    question:
      "Por que Red-Black trees são preferidas em sistemas operacionais?",
    options: [
      "Ocupam menos memória",
      "São mais fáceis de implementar",
      "Têm menos rotações em inserções",
      "São sempre mais rápidas que AVL",
    ],
    correctAnswer: 2,
    explanation:
      "Red-Black trees requerem menos rotações durante inserções e remoções, o que é importante para sistemas onde essas operações são frequentes.",
  },
  {
    id: 7,
    question: "Qual é a complexidade de busca em uma Red-Black tree?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    correctAnswer: 1,
    explanation:
      "Assim como AVL, a busca em Red-Black trees é O(log n) devido ao balanceamento, embora possa ser ligeiramente mais lenta que AVL por ter altura maior.",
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
          <p className="text-6xl font-bold mb-4 text-red-600">
            {score}/{questions.length}
          </p>
          <p className="text-2xl mb-6 text-gray-600">
            {percentage >= 70
              ? "🎉 Excelente! Você domina Red-Black Trees!"
              : percentage >= 50
              ? "👍 Bom trabalho! Continue estudando."
              : "📚 Continue praticando para melhorar!"}
          </p>
          <button
            onClick={handleRestart}
            className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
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
            Quiz - Árvores Red-Black
          </h2>
          <span className="text-lg font-semibold text-gray-600">
            {currentQuestion + 1}/{questions.length}
          </span>
        </div>

        <div className="mb-8">
          <div className="bg-gray-200 h-3 rounded-full overflow-hidden">
            <div
              className="bg-red-500 h-full transition-all duration-300"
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
                    : "bg-red-100 border-2 border-red-500"
                  : "bg-gray-50 border-2 border-gray-200 hover:border-red-300"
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
              className="flex-1 py-4 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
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
