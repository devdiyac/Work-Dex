const Subject = require('../models/Subject');
const Note = require('../models/Note');
const StudySession = require('../models/StudySession');

// --- STUDY SUBJECTS CONTROLLERS ---

// @desc    Get all study subjects
// @route   GET /api/study/subjects
// @access  Private
const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({ userId: req.user._id });
    res.json({ success: true, count: subjects.length, data: subjects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a study subject
// @route   POST /api/study/subjects
// @access  Private
const createSubject = async (req, res) => {
  try {
    const { name, color, icon } = req.body;
    
    if (!name) {
      return res.status(400).json({ success: false, message: 'Please add a subject name' });
    }

    const subject = await Subject.create({
      userId: req.user._id,
      name,
      color: color || 'blue',
      icon: icon || 'calculator'
    });

    res.status(201).json({ success: true, data: subject });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update a study subject (e.g. rename)
// @route   PUT /api/study/subjects/:id
// @access  Private
const updateSubject = async (req, res) => {
  try {
    let subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found' });
    }

    if (subject.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    subject = await Subject.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({ success: true, data: subject });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a study subject (and associated notes)
// @route   DELETE /api/study/subjects/:id
// @access  Private
const deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found' });
    }

    if (subject.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    // Delete subject
    await subject.deleteOne();

    // Delete associated notes (flexible matching for string subjectId)
    await Note.deleteMany({ userId: req.user._id, subjectId: req.params.id });

    res.json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// --- STUDY NOTES CONTROLLERS ---

// @desc    Get all notes
// @route   GET /api/study/notes
// @access  Private
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user._id });
    res.json({ success: true, count: notes.length, data: notes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a note
// @route   POST /api/study/notes
// @access  Private
const createNote = async (req, res) => {
  try {
    const { subjectId, content, important } = req.body;

    if (!subjectId || !content) {
      return res.status(400).json({ success: false, message: 'Please provide subject ID and content' });
    }

    const note = await Note.create({
      userId: req.user._id,
      subjectId,
      content,
      important: important || false
    });

    res.status(201).json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update a note content
// @route   PUT /api/study/notes/:id
// @access  Private
const updateNote = async (req, res) => {
  try {
    let note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    note = await Note.findByIdAndUpdate(
      req.params.id,
      { content: req.body.content, timestamp: Date.now() },
      { new: true }
    );

    res.json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a note
// @route   DELETE /api/study/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    await note.deleteOne();

    res.json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Toggle note importance
// @route   PUT /api/study/notes/:id/toggle-important
// @access  Private
const toggleNoteImportance = async (req, res) => {
  try {
    let note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ success: false, message: 'Note not found' });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    note.important = !note.important;
    await note.save();

    res.json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// --- STUDY SESSIONS CONTROLLERS ---

// @desc    Get study sessions
// @route   GET /api/study/sessions
// @access  Private
const getStudySessions = async (req, res) => {
  try {
    const sessions = await StudySession.find({ userId: req.user._id });
    res.json({ success: true, count: sessions.length, data: sessions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a study session
// @route   POST /api/study/sessions
// @access  Private
const createStudySession = async (req, res) => {
  try {
    const { subjectId, duration, timestamp } = req.body;

    if (!duration) {
      return res.status(400).json({ success: false, message: 'Duration is required' });
    }

    const session = await StudySession.create({
      userId: req.user._id,
      subjectId: subjectId || 'independent',
      duration,
      timestamp: timestamp || Date.now()
    });

    res.status(201).json({ success: true, data: session });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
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
};
