const { StatusCodes } = require('http-status-codes');

const chatService = require('../services/chatService');

class ChatController {

    async handleChat(req, res) {

        try {

            const { message } = req.body;

            const { projectId } = req.params;

            if (!message || typeof message !== 'string') {

                return res.status(StatusCodes.BAD_REQUEST).json({
                    success: false,
                    error: 'Tin nhắn không hợp lệ'
                });
            }

            const reply = await chatService.processChat(
                projectId,
                message
            );

            return res.status(StatusCodes.OK).json({
                success: true,
                reply
            });

        } catch (error) {

            console.error(error);

            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                error: 'Lỗi chatbot'
            });
        }
    }

    async handleTrain(req, res) {

        try {

            const { projectId } = req.params;

            const { text } = req.body;

            if (!text || typeof text !== 'string' || text.trim().length === 0) {

                return res.status(StatusCodes.BAD_REQUEST).json({
                    success: false,
                    error: 'text không hợp lệ'
                });
            }

            const inserted = await chatService.processTrain(
                projectId,
                text
            );

            return res.status(StatusCodes.CREATED).json({
                success: true,
                chunks: inserted
            });

        } catch (error) {

            console.error(error);

            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                error: 'Train failed'
            });
        }
    }

    async getHistory(req, res) {

        try {

            const { projectId } = req.params;

            const history = await chatService.getHistory(projectId);

            return res.status(StatusCodes.OK).json({
                success: true,
                data: history
            });

        } catch (error) {

            console.error(error);

            return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
                success: false,
                error: 'Cannot get history'
            });
        }
    }
}

module.exports = new ChatController();
