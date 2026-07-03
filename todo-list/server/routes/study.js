const express = require('express');
const {
  getSubjects,
  createSubject,
  updateSubject,
  deleteSubject,
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  toggleNoteImportance,
  getStudySessions,
  createStudySession
} = require('../controllers/studyController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Subjects routes
router.route('/subjects')
  .get(getSubjects)
  .post(createSubject);

router.route('/subjects/:id')
  .put(updateSubject)
  .delete(deleteSubject);

// Notes routes
router.route('/notes')
  .get(getNotes)
  .post(createNote);

router.route('/notes/:id')
  .put(updateNote)
  .delete(deleteNote);

router.route('/notes/:id/toggle-important')
  .put(toggleNoteImportance);

// Sessions routes
router.route('/sessions')
  .get(getStudySessions)
  .post(createStudySession);

module.exports = router;
