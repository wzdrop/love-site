import { useState } from 'react';
import './App.css';

type Question = {
  id: number;
  emoji: string;
  question: string;
  type: 'text' | 'choice';
  placeholder?: string;
  choices?: string[];
  section: 'couple' | 'future';
};

type QuizQuestion = {
  id: number;
  emoji: string;
  question: string;
  choices: string[];
  correctAnswer: string;
};

const questions: Question[] = [
  // ---------------- NOUS DEUX ----------------

  {
    id: 1,
    emoji: '❤️',
    question: 'Quand as-tu compris que tu m’aimais ?',
    type: 'text',
    placeholder: 'Raconte-moi ce moment...',
    section: 'couple',
  },
  {
    id: 2,
    emoji: '🥹',
    question: 'Quel est ton plus beau souvenir avec moi ?',
    type: 'text',
    placeholder: 'Le souvenir qui te vient directement en tête...',
    section: 'couple',
  },
  {
    id: 3,
    emoji: '👀',
    question: 'Comment étais-je habillé la première fois qu’on s’est vus ?',
    type: 'choice',
    choices: [
      'Un haut noir et un pantalon en lin blanc',
      'Une chemise blanche et un pantalon noir',
      'Un maillot de basket et un short',
    ],
    section: 'couple',
  },
  {
    id: 4,
    emoji: '💭',
    question: 'Quelle était ta toute première impression de moi ?',
    type: 'text',
    placeholder: 'Sois honnête 👀',
    section: 'couple',
  },
  {
    id: 5,
    emoji: '💍',
    question:
      'À quel moment t’es-tu dit que tu voulais vraiment finir ta vie avec moi ?',
    type: 'text',
    placeholder: 'Je veux tout savoir...',
    section: 'couple',
  },
  {
    id: 6,
    emoji: '🫶',
    question: 'Qu’est-ce que tu préfères chez moi ?',
    type: 'text',
    placeholder: 'Une chose... ou plusieurs ❤️',
    section: 'couple',
  },
  {
    id: 7,
    emoji: '🍝',
    question: 'Quel est notre restaurant préféré ?',
    type: 'choice',
    choices: ['McDo', 'Le Spot', 'Cosi'],
    section: 'couple',
  },
  {
    id: 8,
    emoji: '💋',
    question: 'Où est-ce qu’on s’est embrassés pour la première fois ?',
    type: 'choice',
    choices: [
      'Sur une rivière',
      'À Marignane, sur le parking',
      'Chez moi',
    ],
    section: 'couple',
  },

  // ---------------- NOTRE AVENIR ----------------

  {
    id: 9,
    emoji: '🔮',
    question: 'Où est-ce que tu nous imagines dans 5 ans ?',
    type: 'text',
    placeholder: 'Imagine notre vie dans quelques années...',
    section: 'future',
  },
  {
    id: 10,
    emoji: '🏡',
    question: 'Tu nous vois plutôt dans une maison ou un appartement ?',
    type: 'choice',
    choices: [
      'Une maison 🏡',
      'Un appartement 🏙️',
      'Peu importe tant qu’on est ensemble ❤️',
    ],
    section: 'future',
  },
  {
    id: 11,
    emoji: '✈️',
    question: 'Quel voyage tu veux absolument faire avec moi ?',
    type: 'text',
    placeholder: 'Une destination de rêve...',
    section: 'future',
  },
  {
    id: 12,
    emoji: '💍',
    question: 'Est-ce que tu veux qu’on se marie un jour ?',
    type: 'choice',
    choices: [
      'Oui ❤️',
      'Évidemment 💍',
      'On verra 👀',
    ],
    section: 'future',
  },
  {
    id: 13,
    emoji: '👶',
    question: 'Combien d’enfants tu imagines pour nous ?',
    type: 'choice',
    choices: ['0', '1', '2', '3', '4 ou plus 😭'],
    section: 'future',
  },
  {
    id: 14,
    emoji: '🌍',
    question: 'Dans quelle ville ou quel pays tu voudrais qu’on vive ?',
    type: 'text',
    placeholder: 'France, étranger, bord de mer...',
    section: 'future',
  },
  {
    id: 15,
    emoji: '✨',
    question: 'Quel projet tu rêves qu’on réalise ensemble ?',
    type: 'text',
    placeholder: 'Un projet, un rêve, quelque chose à construire ensemble...',
    section: 'future',
  },
];

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    emoji: '🚗',
    question: 'Quelle est ma voiture de rêve ?',
    choices: [
      'Nissan GT-R R35',
      'Toyota Supra MK5',
      'BMW M4 Competition',
      'Porsche 911 GT3',
    ],
    correctAnswer: 'Nissan GT-R R35',
  },
  {
    id: 2,
    emoji: '🍔',
    question: 'Quel est mon plat préféré ?',
    choices: [
      'Pizza',
      'Burger',
      'Tacos',
      'Pâtes carbonara',
    ],
    correctAnswer: 'Burger',
  },
  {
    id: 3,
    emoji: '🎮',
    question: 'Quel est mon jeu vidéo préféré ?',
    choices: [
      'Call of Duty',
      'Red Dead Redemption 2',
      'GTA V',
      'Minecraft',
    ],
    correctAnswer: 'GTA V',
  },
  {
    id: 4,
    emoji: '✈️',
    question: 'Quel pays je rêve le plus de visiter ?',
    choices: [
      'Japon',
      'États-Unis',
      'Italie',
      'Émirats arabes unis',
    ],
    correctAnswer: 'États-Unis',
  },
  {
    id: 5,
    emoji: '👄',
    question: 'Qu’est-ce que je préfère le plus chez toi ?',
    choices: [
      'Tes yeux',
      'Tes cheveux',
      'Ta bouche',
      'Ton sourire',
    ],
    correctAnswer: 'Ta bouche',
  },
  {
    id: 6,
    emoji: '🎵',
    question: 'Quel est mon artiste préféré ?',
    choices: [
      'Travis Scott',
      'Don Toliver',
      'Drake',
      'The Weeknd',
    ],
    correctAnswer: 'Don Toliver',
  },
  {
    id: 7,
    emoji: '🥤',
    question: 'Quelle est ma boisson préférée ?',
    choices: [
      'Ice Tea',
      'Red Bull',
      'Coca-Cola',
      'Orangina',
    ],
    correctAnswer: 'Coca-Cola',
  },
  {
    id: 8,
    emoji: '🏎️',
    question: 'Quel est mon film préféré ?',
    choices: [
      'Fast & Furious',
      'Cars',
      'Transformers',
      'Need for Speed',
    ],
    correctAnswer: 'Cars',
  },
  {
    id: 9,
    emoji: '😤',
    question: 'Quel truc m’énerve particulièrement chez les gens ?',
    choices: [
      'Les gens qui parlent trop fort',
      'Les gens en retard',
      'Les bruits de bouche',
      'Les gens qui coupent la parole',
    ],
    correctAnswer: 'Les bruits de bouche',
  },
  {
    id: 10,
    emoji: '💰',
    question:
      'Si je devenais millionnaire demain, quel serait mon premier gros achat ?',
    choices: [
      'Une maison',
      'Une Nissan GT-R R35',
      'Une Rolex',
      'Un voyage autour du monde',
    ],
    correctAnswer: 'Une Nissan GT-R R35',
  },
];

function App() {
  const [started, setStarted] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answers, setAnswers] = useState<Record<number, string>>({});

  const [coupleFinished, setCoupleFinished] = useState(false);

  const [quizStarted, setQuizStarted] = useState(false);

  const [currentQuizQuestion, setCurrentQuizQuestion] = useState(0);

  const [quizAnswer, setQuizAnswer] = useState('');

  const [answerValidated, setAnswerValidated] = useState(false);

  const [quizScore, setQuizScore] = useState(0);

  const [quizFinished, setQuizFinished] = useState(false);

  // ---------------- ACCUEIL ----------------

  if (!started) {
    return (
      <main className="love-page">
        <FloatingHearts />

        <section className="hero-card">
          <div className="mini-heart">♥</div>

          <p className="eyebrow">Juste pour toi</p>

          <h1>
            J’ai créé quelque chose
            <span> rien que pour nous ❤️</span>
          </h1>

          <p className="subtitle">
            Quelques questions, des souvenirs, notre avenir…
            et surtout beaucoup d’amour.
          </p>

          <button
            className="start-button"
            onClick={() => setStarted(true)}
          >
            Commencer
            <span>♥</span>
          </button>

          <p className="secret-text">
            Une petite surprise t’attend à la fin 👀
          </p>
        </section>
      </main>
    );
  }

  // ---------------- QUESTIONS COUPLE / AVENIR ----------------

  if (!coupleFinished) {
    const question = questions[currentQuestion];

    const currentAnswer = answers[question.id] || '';

    const progress =
      ((currentQuestion + 1) / questions.length) * 100;

    const isFuture = question.section === 'future';

    const selectAnswer = (answer: string) => {
      setAnswers((previousAnswers) => ({
        ...previousAnswers,
        [question.id]: answer,
      }));
    };

    const nextQuestion = () => {
      if (!currentAnswer.trim()) return;

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((previous) => previous + 1);
      } else {
        setCoupleFinished(true);
      }
    };

    const previousQuestion = () => {
      if (currentQuestion > 0) {
        setCurrentQuestion((previous) => previous - 1);
      }
    };

    return (
      <main className="love-page">
        <FloatingHearts />

        <section className="question-container">
          <div className="question-top">
            <button
              className="back-button"
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
            >
              ←
            </button>

            <p>
              Question {currentQuestion + 1}
              <span> / {questions.length}</span>
            </p>

            <div className="top-heart">♥</div>
          </div>

          <div className="progress-background">
            <div
              className="progress-bar"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div
            className="question-card"
            key={currentQuestion}
          >
            <div className="question-emoji">
              {question.emoji}
            </div>

            <p className="eyebrow">
              {isFuture ? 'Notre avenir' : 'Nous deux'}
            </p>

            <h2>{question.question}</h2>

            {question.type === 'text' && (
              <textarea
                value={currentAnswer}
                onChange={(e) =>
                  selectAnswer(e.target.value)
                }
                placeholder={question.placeholder}
                className="answer-textarea"
              />
            )}

            {question.type === 'choice' && (
              <div className="choices">
                {question.choices?.map((choice) => (
                  <button
                    key={choice}
                    className={`choice-button ${
                      currentAnswer === choice
                        ? 'selected'
                        : ''
                    }`}
                    onClick={() => selectAnswer(choice)}
                  >
                    <span className="choice-circle">
                      {currentAnswer === choice ? '♥' : ''}
                    </span>

                    {choice}
                  </button>
                ))}
              </div>
            )}

            <button
              className="continue-button"
              onClick={nextQuestion}
              disabled={!currentAnswer.trim()}
            >
              {currentQuestion === questions.length - 1
                ? 'Terminer'
                : 'Continuer'}

              <span>→</span>
            </button>
          </div>

          <p className="question-footer">
            {isFuture
              ? 'Imagine notre futur comme tu en rêves ❤️'
              : 'Prends ton temps, je veux une vraie réponse ❤️'}
          </p>
        </section>
      </main>
    );
  }

  // ---------------- INTRO QUIZ ----------------

  if (!quizStarted) {
    return (
      <main className="love-page">
        <FloatingHearts />

        <section className="hero-card final-card">
          <div className="mini-heart">?</div>

          <p className="eyebrow">
            Maintenant, voyons voir...
          </p>

          <h2 className="final-title">
            Tu me connais
            <span> vraiment ? 👀</span>
          </h2>

          <p className="subtitle">
            10 questions sur moi.
            Certaines sont faciles… mais je t’ai quand même
            préparé quelques pièges 😭
          </p>

          <div className="final-divider">
            <span>♥</span>
          </div>

          <p className="next-teaser">
            Ton objectif
          </p>

          <h3>Faire 10/10 ❤️</h3>

          <button
            className="start-button"
            onClick={() => setQuizStarted(true)}
          >
            Lancer le quiz
            <span>→</span>
          </button>
        </section>
      </main>
    );
  }

  // ---------------- SCORE FINAL ----------------

  if (quizFinished) {
    const getResult = () => {
      if (quizScore === 10) {
        return {
          emoji: '🏆❤️',
          title: '10/10',
          message:
            'Bon… là c’est inquiétant 😭 Tu me connais mieux que moi-même.',
        };
      }

      if (quizScore >= 8) {
        return {
          emoji: '🥹❤️',
          title: `${quizScore}/10`,
          message:
            'Presque parfait… tu me connais vraiment par cœur ❤️',
        };
      }

      if (quizScore >= 6) {
        return {
          emoji: '👀💕',
          title: `${quizScore}/10`,
          message:
            'Pas mal du tout… mais il va falloir encore m’étudier un peu 👀',
        };
      }

      if (quizScore >= 4) {
        return {
          emoji: '😭',
          title: `${quizScore}/10`,
          message:
            'Alors là… je crois qu’on va devoir avoir une petite discussion 😭❤️',
        };
      }

      return {
        emoji: '💀❤️',
        title: `${quizScore}/10`,
        message:
          'Mais t’es qui ??? 😭 Je vais devoir tout t’apprendre sur moi.',
      };
    };

    const result = getResult();

    return (
      <main className="love-page">
        <FloatingHearts />

        <section className="hero-card final-card">
          <div className="question-emoji">
            {result.emoji}
          </div>

          <p className="eyebrow">
            Résultat du quiz
          </p>

          <h2 className="final-title">
            {result.title}
          </h2>

          <p className="subtitle">
            {result.message}
          </p>

          <div className="final-divider">
            <span>♥</span>
          </div>

          <p className="next-teaser">
            Et maintenant...
          </p>

          <h3>J’ai encore quelque chose pour toi ❤️</h3>

          <button className="start-button">
            Continuer
            <span>→</span>
          </button>
        </section>
      </main>
    );
  }

  // ---------------- QUIZ ----------------

  const quizQuestion =
    quizQuestions[currentQuizQuestion];

  const quizProgress =
    ((currentQuizQuestion + 1) / quizQuestions.length) * 100;

  const isCorrect =
    quizAnswer === quizQuestion.correctAnswer;

  const validateQuizAnswer = () => {
    if (!quizAnswer || answerValidated) return;

    if (quizAnswer === quizQuestion.correctAnswer) {
      setQuizScore((previous) => previous + 1);
    }

    setAnswerValidated(true);
  };

  const nextQuizQuestion = () => {
    if (currentQuizQuestion < quizQuestions.length - 1) {
      setCurrentQuizQuestion((previous) => previous + 1);

      setQuizAnswer('');
      setAnswerValidated(false);
    } else {
      setQuizFinished(true);
    }
  };

  return (
    <main className="love-page">
      <FloatingHearts />

      <section className="question-container">
        <div className="question-top">
          <div />

          <p>
            Quiz {currentQuizQuestion + 1}
            <span> / {quizQuestions.length}</span>
          </p>

          <div className="top-heart">
            {quizScore} ♥
          </div>
        </div>

        <div className="progress-background">
          <div
            className="progress-bar"
            style={{ width: `${quizProgress}%` }}
          />
        </div>

        <div
          className="question-card"
          key={currentQuizQuestion}
        >
          <div className="question-emoji">
            {quizQuestion.emoji}
          </div>

          <p className="eyebrow">
            Tu me connais vraiment ?
          </p>

          <h2>
            {quizQuestion.question}
          </h2>

          <div className="choices">
            {quizQuestion.choices.map((choice) => {
              let className = 'choice-button';

              if (
                answerValidated &&
                choice === quizQuestion.correctAnswer
              ) {
                className += ' quiz-correct';
              } else if (
                answerValidated &&
                choice === quizAnswer &&
                choice !== quizQuestion.correctAnswer
              ) {
                className += ' quiz-wrong';
              } else if (
                !answerValidated &&
                quizAnswer === choice
              ) {
                className += ' selected';
              }

              return (
                <button
                  key={choice}
                  className={className}
                  disabled={answerValidated}
                  onClick={() => setQuizAnswer(choice)}
                >
                  <span className="choice-circle">
                    {answerValidated &&
                    choice === quizQuestion.correctAnswer
                      ? '✓'
                      : answerValidated &&
                          choice === quizAnswer &&
                          !isCorrect
                        ? '×'
                        : quizAnswer === choice
                          ? '♥'
                          : ''}
                  </span>

                  {choice}
                </button>
              );
            })}
          </div>

          {answerValidated && (
            <div
              className={
                isCorrect
                  ? 'quiz-feedback correct-feedback'
                  : 'quiz-feedback wrong-feedback'
              }
            >
              {isCorrect ? (
                <>
                  <strong>Bien joué ❤️</strong>
                  <span>Tu me connais vraiment.</span>
                </>
              ) : (
                <>
                  <strong>Eh non 😭</strong>
                  <span>
                    La bonne réponse était :{' '}
                    {quizQuestion.correctAnswer}
                  </span>
                </>
              )}
            </div>
          )}

          {!answerValidated ? (
            <button
              className="continue-button"
              disabled={!quizAnswer}
              onClick={validateQuizAnswer}
            >
              Valider ma réponse
              <span>♥</span>
            </button>
          ) : (
            <button
              className="continue-button"
              onClick={nextQuizQuestion}
            >
              {currentQuizQuestion ===
              quizQuestions.length - 1
                ? 'Voir mon résultat'
                : 'Question suivante'}

              <span>→</span>
            </button>
          )}
        </div>

        <p className="question-footer">
          Pas le droit de tricher 👀❤️
        </p>
      </section>
    </main>
  );
}

function FloatingHearts() {
  return (
    <div className="hearts">
      <span>♡</span>
      <span>♥</span>
      <span>♡</span>
      <span>♥</span>
      <span>♡</span>
      <span>♥</span>
    </div>
  );
}

export default App;