const express = require('express');

const router = express.Router();

const chatController = require('../controllers/chatController');

router.post('/:projectId/chat', chatController.handleChat);

router.post('/:projectId/train', chatController.handleTrain);

router.get('/:projectId/history', chatController.getHistory);

module.exports = router;