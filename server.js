import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory store for development if MongoDB is not available
const users = [];
const roadmaps = [];

// API: Analyze Skills
app.post('/api/analyze-skills', (req, res) => {
  const { currentSkills, currentRole, targetRole } = req.body;
  
  if (!targetRole) {
    return res.status(400).json({ error: 'Target role is required' });
  }

  // Artificial AI Gap Analysis
  const gapAnalysis = {
    missingSkills: ['Advanced React', 'Node.js Basics', 'System Design', 'MongoDB'],
    matchPercentage: 35,
    message: `You have a good foundation as a ${currentRole || 'beginner'}. To become a ${targetRole}, you need to focus on backend technologies and system architecture.`,
  };

  res.json(gapAnalysis);
});

// API: Generate Roadmap
app.post('/api/generate-roadmap', (req, res) => {
  const { targetRole, missingSkills } = req.body;

  // Mock AI roadmap generation
  const generatedRoadmap = {
    id: Date.now().toString(),
    targetRole,
    stages: [
      {
        stage: 'Beginner',
        title: 'Foundations',
        duration: '2 Weeks',
        topics: [
          { id: 't1', title: 'HTML, CSS & Vanilla JS Basics', completed: false, resources: [{ name: 'MDN Web Docs', url: 'https://developer.mozilla.org/' }] },
          { id: 't2', title: 'Intro to Node.js & npm', completed: false, resources: [{ name: 'Node.js Crash Course (YouTube)', url: '#' }] }
        ]
      },
      {
        stage: 'Intermediate',
        title: 'Core Skills Development',
        duration: '4 Weeks',
        topics: [
          { id: 't3', title: 'React.js State Management', completed: false, resources: [{ name: 'React UI Docs', url: 'https://react.dev' }] },
          { id: 't4', title: 'Express & RESTful APIs', completed: false, resources: [{ name: 'Express Guide', url: 'https://expressjs.com' }] },
          { id: 't5', title: 'MongoDB & Mongoose Basics', completed: false, resources: [{ name: 'MongoDB Atlas Tutorial', url: '#' }] }
        ]
      },
      {
        stage: 'Advanced',
        title: 'Mastery & Interview Prep',
        duration: '3 Weeks',
        topics: [
          { id: 't6', title: 'Full Stack Integration', completed: false, resources: [{ name: 'Fullstack Open', url: '#' }] },
          { id: 't7', title: 'System Design Basics', completed: false, resources: [{ name: 'System Design Primer', url: '#' }] }
        ]
      }
    ],
    overallProgress: 0
  };

  roadmaps.push(generatedRoadmap);
  res.json(generatedRoadmap);
});

// API: Get Progress
app.get('/api/progress/:roadmapId', (req, res) => {
  const roadmap = roadmaps.find(r => r.id === req.params.roadmapId);
  if (!roadmap) return res.status(404).json({ error: 'Roadmap not found' });
  res.json(roadmap);
});

// API: Update Progress
app.post('/api/progress/:roadmapId/topic/:topicId', (req, res) => {
  const { completed } = req.body;
  const roadmap = roadmaps.find(r => r.id === req.params.roadmapId);
  
  if (!roadmap) return res.status(404).json({ error: 'Roadmap not found' });

  let updated = false;
  let totalTopics = 0;
  let completedTopics = 0;

  roadmap.stages.forEach(stage => {
    stage.topics.forEach(topic => {
      totalTopics++;
      if (topic.id === req.params.topicId) {
        topic.completed = completed;
        updated = true;
      }
      if (topic.completed) completedTopics++;
    });
  });

  if (!updated) return res.status(404).json({ error: 'Topic not found' });

  roadmap.overallProgress = Math.round((completedTopics / totalTopics) * 100);
  
  res.json({ success: true, progress: roadmap.overallProgress, roadmap });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
