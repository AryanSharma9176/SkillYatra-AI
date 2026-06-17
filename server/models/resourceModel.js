import mongoose from 'mongoose';

const resourceSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  topic: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
});

const Resource = mongoose.model('Resource', resourceSchema);

export default Resource;
