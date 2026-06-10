import express from "express";
import { sendEmail } from "../services/email.service.js";

const router = express.Router();

router.post("/send-email", async (req, res) => {
    try {
        const { to, subject, html, projectName } = req.body;

        if (!to || !subject || !html) {
            return res.status(400).json({
                success: false,
                message: "to, subject and html are required",
            });
        }

        await sendEmail({ to, subject, html, projectName });

        return res.status(200).json({
            success: true,
            message: "Email sent successfully",
        });
    } catch (error) {
        console.error("SEND EMAIL API ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});


export default router;