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
    question: "Qual é a principal diferença entre Árvore B e Árvore B+?",
    options: [
      "B+ tem mais chaves por nó",
      "B+ armazena dados apenas nas folhas",
      "B é mais rápida para buscas",
      "B+ não permite duplicatas",
    ],
    correctAnswer: 1,
    explanation:
      "A principal diferença é que a Árvore B+ armazena todos os dados apenas nas folhas, enquanto a Árvore B armazena dados em todos os nós. Nós internos em B+ contêm apenas chaves para navegação.",
  },
  {
    id: 2,
    question: "Por que Árvores B/B+ são usadas em bancos de dados?",
    options: [
      "São mais simples de implementar",
      "Ocupam menos memória",
      "Minimizam acessos ao disco",
      "Permitem duplicatas",
    ],
    correctAnswer: 2,
    explanation:
      "Árvores B/B+ minimizam o número de acessos ao disco porque cada nó pode armazenar muitas chaves (alta ordem), reduzindo drasticamente a altura da árvore. Menos altura = menos leituras de disco.",
  },
  {
    id: 3,
    question:
      "Qual vantagem a Árvore B+ tem sobre a Árvore B para range queries?",
    options: [
      "Busca mais rápida",
      "Folhas conectadas em lista ligada",
      "Menor uso de memória",
      "Inserção mais eficiente",
    ],
    correctAnswer: 1,
    explanation:
      "Na Árvore B+, todas as folhas estão conectadas em uma lista ligada, permitindo varreduras sequenciais eficientes. Para obter valores em um intervalo, basta encontrar o início e percorrer a lista das folhas.",
  },
  {
    id: 4,
    question:
      "Se uma Árvore B tem ordem 100, quantas chaves no máximo cada nó pode ter?",
    options: ["50", "99", "100", "199"],
    correctAnswer: 3,
    explanation:
      "Uma árvore B de ordem m pode ter no máximo 2m-1 chaves por nó. Para ordem 100, o máximo é 2(100)-1 = 199 chaves por nó.",
  },
  {
    id: 5,
    question: "Qual estrutura é melhor para dados em memória RAM?",
    options: ["Árvore B", "Árvore B+", "Árvore AVL", "Todas iguais"],
    correctAnswer: 2,
    explanation:
      "Árvores AVL (e outras árvores binárias balanceadas) são melhores para dados em memória RAM. Árvores B/B+ foram projetadas para otimizar acessos ao disco, não operações em memória.",
  },
  {
    id: 6,
    question:
      "O que acontece quando um nó em uma Árvore B fica cheio durante inserção?",
    options: [
      "Gera erro",
      "Sobrescreve valores antigos",
      "O nó é dividido (split)",
      "Cria uma nova árvore",
    ],
    correctAnswer: 2,
    explanation:
      "Quando um nó fica cheio, ele é dividido (split) em dois nós. A chave do meio é promovida para o nó pai, e as chaves restantes são distribuídas entre os dois novos nós filhos.",
  },
  {
    id: 7,
    question:
      "Quantos níveis tem uma Árvore B+ de ordem 100 com 1 milhão de chaves?",
    options: [
      "Cerca de 3-4 níveis",
      "Cerca de 10 níveis",
      "Cerca de 20 níveis",
      "Mais de 50 níveis",
    ],
    correctAnswer: 0,
    explanation:
      "Com ordem 100, cada nó pode ter ~100-200 chaves. Com 1 milhão de registros, a árvore terá apenas 3-4 níveis de profundidade. Isso significa apenas 3-4 acessos ao disco para qualquer busca!",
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
          <p className="text-6xl font-bold mb-4 text-indigo-600">
            {score}/{questions.length}
          </p>
          <p className="text-2xl mb-6 text-gray-600">
            {percentage >= 70
              ? "🎉 Excelente! Você domina Árvores B/B+!"
              : percentage >= 50
              ? "👍 Bom trabalho! Continue estudando."
              : "📚 Continue praticando para melhorar!"}
          </p>
          <button
            onClick={handleRestart}
            className="px-8 py-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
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
            Quiz - Árvores B e B+
          </h2>
          <span className="text-lg font-semibold text-gray-600">
            {currentQuestion + 1}/{questions.length}
          </span>
        </div>

        <div className="mb-8">
          <div className="bg-gray-200 h-3 rounded-full overflow-hidden">
            <div
              className="bg-indigo-500 h-full transition-all duration-300"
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
                    : "bg-indigo-100 border-2 border-indigo-500"
                  : "bg-gray-50 border-2 border-gray-200 hover:border-indigo-300"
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
              className="flex-1 py-4 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-300 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 disabled:hover:scale-100 shadow-lg"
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
