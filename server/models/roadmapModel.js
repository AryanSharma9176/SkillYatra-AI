import mongoose from 'mongoose';

const roadmapSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    goal: {
      type: String,
      required: true,
    },
    level: {
      type: String,
      required: true,
    },
    hoursPerWeek: {
      type: String,
      required: true,
    },
    progress: {
      type: Number,
      required: true,
      default: 0,
    },
    steps: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'RoadmapStep',
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Roadmap = mongoose.model('Roadmap', roadmapSchema);

export default Roadmap;
