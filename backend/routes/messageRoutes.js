import express from 'express';
import { protectRoute } from '../middleware/auth.js';

const messageRouter = express.Router();

// Placeholder for message routes
messageRouter.get("/", protectRoute, (req, res) => {
    res.json({
        success: true,
        message: "Message routes working"
    });
});

export default messageRouter;