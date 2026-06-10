import { transporter } from "../config/mail.js";

export const sendEmail = async ({
    to,
    subject,
    html,
    projectName = "Netflix",
}) => {
    try {
        if (!to) throw new Error("Recipient email is required");
        if (!subject) throw new Error("Email subject is required");
        if (!html) throw new Error("Email content is required");

        const info = await transporter.sendMail({
            from: `"${projectName}" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html,
        });

        console.log(`Email sent to ${to}:`, info.messageId);
        return info;
    } catch (error) {
        console.error("SEND EMAIL ERROR:", error);
        throw error;
    }
};