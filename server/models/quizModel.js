import mongoose from 'mongoose';

const quizSchema = mongoose.Schema({
  stepId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'RoadmapStep',
  },
  questions: [
    {
      question: String,
      options: [String],
      correctAnswer: String,
    },
  ],
});

const Quiz = mongoose.model('Quiz', quizSchema);

export default Quiz;
