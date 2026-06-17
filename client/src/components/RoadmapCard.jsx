import React, { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import API from '../services/api';
import { toast } from 'react-toastify';

const RoadmapCard = ({ step, index, onStepComplete }) => {
  const [showLearnModal, setShowLearnModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [learningContent, setLearningContent] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLearnNow = async () => {
    setLoading(true);
    setShowLearnModal(true);
    try {
      const { data } = await API.post('/roadmap/learn', { topic: step.title });
      setLearningContent(data.content);
    } catch (error) {
      toast.error("Failed to load learning content.");
    } finally {
      setLoading(false);
    }
  };

  const handleTestKnowledge = async () => {
    setLoading(true);
    setShowQuizModal(true);
    setQuizResult(null);
    setUserAnswers({});
    try {
      const { data } = await API.post('/roadmap/quiz', { topic: step.quizTopic });
      setQuiz(data);
    } catch (error) {
      toast.error("Failed to load quiz.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleAnswerChange = (qIndex, option) => {
      setUserAnswers({...userAnswers, [qIndex]: option});
  }

  const submitQuiz = async () => {
      let score = 0;
      quiz.forEach((q, index) => {
          if(userAnswers[index] === q.correctAnswer) {
              score++;
          }
      });
      const percentage = (score / quiz.length) * 100;
      setQuizResult({score, percentage});

      if(percentage >= 70) {
          toast.success(`Quiz passed with ${percentage}%!`);
          await API.put('/roadmap/complete', { stepId: step._id });
          onStepComplete();
          setShowQuizModal(false);
      } else {
          toast.error(`Quiz failed with ${percentage}%. Please try again.`);
      }
  }

  return (
    <div className="relative flex items-center">
      <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-2">{step.title}</h3>
          <p className="text-gray-400 mb-2">{step.description}</p>
          <p className="text-sm text-indigo-400 mb-4">{step.duration}</p>
          <div className="flex gap-2 mb-4">
            {step.resources.map(r => <span key={r} className="text-xs bg-gray-700 px-2 py-1 rounded-full">{r.split('.')[1]}</span>)}
          </div>
          <div className="flex gap-4">
            <button onClick={handleLearnNow} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
              Learn Now
            </button>
            <button onClick={handleTestKnowledge} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
              Test Knowledge
            </button>
          </div>
        </div>
      </div>
      <div className="w-1/2"></div>

      {/* Dot on the timeline */}
      <div className={`absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center ${step.completed ? 'bg-green-500' : 'bg-indigo-500'}`}>
        {step.completed ? <CheckSquare /> : <Square />}
      </div>

      {/* Learn Modal */}
      {showLearnModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gray-800 p-8 rounded-lg max-w-3xl w-full">
            <h2 className="text-2xl font-bold mb-4">{step.title}</h2>
            {loading ? <p>Loading content...</p> : <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: learningContent.replace(/\n/g, '<br />') }} />}
            <button onClick={() => setShowLearnModal(false)} className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {showQuizModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gray-800 p-8 rounded-lg max-w-3xl w-full">
            <h2 className="text-2xl font-bold mb-4">Quiz: {step.quizTopic}</h2>
            {loading ? <p>Loading quiz...</p> : (
                quiz && <div>
                    {quiz.map((q, qIndex) => (
                        <div key={qIndex} className="mb-4">
                            <p className="font-semibold">{q.question}</p>
                            <div className="space-y-2 mt-2">
                                {q.options.map((option, oIndex) => (
                                    <label key={oIndex} className="flex items-center">
                                        <input type="radio" name={`q${qIndex}`} value={option} onChange={() => handleAnswerChange(qIndex, option)} className="mr-2"/>
                                        {option}
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                    <button onClick={submitQuiz} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">Submit</button>
                </div>
            )}
             <button onClick={() => setShowQuizModal(false)} className="mt-4 ml-4 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoadmapCard;
