import asyncHandler from 'express-async-handler';
import Resource from '../models/resourceModel.js';
import Roadmap from '../models/roadmapModel.js';

// @desc    Get resources
// @route   GET /api/resources
// @access  Private
const getResources = asyncHandler(async (req, res) => {
  const { type, topic } = req.query;
  const filter = {};

  if (type && type !== 'All') {
    filter.type = type;
  }
  
  const roadmap = await Roadmap.findOne({ userId: req.user._id }).sort({ createdAt: -1 });
  if (roadmap) {
      filter.topic = roadmap.goal;
  } else if (topic) {
      filter.topic = topic;
  }


  const resources = await Resource.find(filter);
  res.json(resources);
});

export { getResources };
