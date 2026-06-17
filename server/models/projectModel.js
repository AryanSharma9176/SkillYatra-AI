import mongoose from 'mongoose';

const projectSchema = mongoose.Schema({
  domain: {
    type: String,
    required: true,
  },
  level: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  technologies: [String],
  estimatedTime: {
    type: String,
  },
  savedBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  ],
});

const Project = mongoose.model('Project', projectSchema);

export default Project;
