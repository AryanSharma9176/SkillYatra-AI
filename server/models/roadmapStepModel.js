import mongoose from 'mongoose';

const roadmapStepSchema = mongoose.Schema({
  roadmapId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Roadmap',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  duration: {
    type: String,
    required: true,
  },
  resources: [String],
  quizTopic: {
    type: String,
  },
  completed: {
    type: Boolean,
    required: true,
    default: false,
  },
});

const RoadmapStep = mongoose.model('RoadmapStep', roadmapStepSchema);

export default RoadmapStep;
