import jwt from "jsonwebtoken";

export const verifyAdmin = (req, res, next) => {
    // Admin responses must never be stored by browsers or proxies.
    res.set("Cache-Control", "private, no-store");

    try {
        const token = req.cookies.adminToken;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.admin = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired session"
        });
    }
};