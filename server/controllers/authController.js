import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Admin Login
export const loginAdmin = async (req, res) => {
    try {
        const { email, password, rememberMe } = req.body;

        // 1. Validate fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // 2. Find admin
        const [admins] = await db.execute(
            "SELECT id, name, email, password FROM admins WHERE email = ? LIMIT 1",
            [email.trim().toLowerCase()]
        );


        if (admins.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const admin = admins[0];

        // 3. Compare password
        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // 4. Generate JWT
        const remember = rememberMe === true;
        const expiresIn = remember ? "7d" : "1d";

        const token = jwt.sign(
            {
                id: admin.id,
                email: admin.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn
            }
        );

        // 5. Set HTTP-only cookie
        res.cookie("adminToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            ...(remember && {
                maxAge: 7 * 24 * 60 * 60 * 1000
            })
        });

        // 6. Send response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            admin: {
                id: admin.id,
                name: admin.name,
                email: admin.email,
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// Check currently logged-in admin
export const getCurrentAdmin = async (req, res) => {
    try {
        const [admins] = await db.execute(
            "SELECT id, name, email FROM admins WHERE id = ? LIMIT 1",
            [req.admin.id]
        );

        if (admins.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Admin not found"
            });
        }

        return res.status(200).json({
            success: true,
            admin: admins[0]
        });

    } catch (error) {
        console.error("Session Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Logout admin
export const logoutAdmin = (req, res) => {
    res.clearCookie("adminToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/"
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};