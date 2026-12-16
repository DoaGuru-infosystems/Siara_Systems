
import db from "../config/db.js";
import {
    serviceCatalog,
    CUSTOM_SERVICE
} from "../constants/serviceCatalog.js";

// POST: Submit contact form
export const createContact = async (req, res) => {
    try {
        const website = String(req.body.website || "").trim();

        // Honeypot protection
        if (website.length > 0) {
            return res.status(200).json({
                success: true,
                message: "Your inquiry has been submitted successfully."
            });
        }

        const {
            source,
            name,
            email,
            phone,
            division,
            service,
            custom_service_requirement,
            message
        } = req.body;
      

        // Required fields
        if (
            !source || !name || !email || !phone ||
            !division || !service || !message
        ) {
            return res.status(400).json({
                success: false,
                message: "All required fields must be filled."
            });
        }


        // Source validation
        if (!["home_page", "contact_page"].includes(source)) {
            return res.status(400).json({
                success: false,
                message: "Invalid form source."
            });
        }

        // Normalize input
        const cleanName = String(name).trim();
        const cleanEmail = String(email).trim().toLowerCase();
        const cleanPhone = String(phone).trim();
        const cleanDivision = String(division).trim();
        const cleanService = String(service).trim();
        const cleanMessage = String(message).trim();
        const cleanCustom = String(
            custom_service_requirement || ""
        ).trim();

        // Length validation
        if (
            cleanName.length > 150 ||
            cleanEmail.length > 255 ||
            cleanPhone.length > 30 ||
            cleanDivision.length > 150 ||
            cleanService.length > 255 ||
            cleanMessage.length > 2000 ||
            cleanCustom.length > 1000
        ) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length."
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        // Phone validation
        const phoneRegex = /^[+]?[\d\s()-]{7,30}$/;

        if (!phoneRegex.test(cleanPhone)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid phone number."
            });
        }

        // Division and service validation
        const allowedServices = serviceCatalog[cleanDivision];

        if (!allowedServices || !allowedServices.includes(cleanService)) {
            return res.status(400).json({
                success: false,
                message: "Invalid division or service selected."
            });
        }

        // Custom service validation
        if (cleanService === CUSTOM_SERVICE && !cleanCustom) {
            return res.status(400).json({
                success: false,
                message: "Please describe your custom service requirement."
            });
        }

        // Save contact
        const [result] = await db.execute(
            `INSERT INTO contacts (
                source,
                name,
                email,
                phone,
                division,
                service,
                custom_service_requirement,
                message
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                source,
                cleanName,
                cleanEmail,
                cleanPhone,
                cleanDivision,
                cleanService,
                cleanService === CUSTOM_SERVICE ? cleanCustom : null,
                cleanMessage
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Your inquiry has been submitted successfully.",
            contactId: result.insertId
        });

    } catch (error) {
        console.error("Create Contact Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to submit your inquiry."
        });
    }
};


// GET: All contact inquiries (Admin)
export const getContacts = async (req, res) => {
    try {
        const [contacts] = await db.execute(
            `SELECT * FROM contacts
             ORDER BY created_at DESC`
        );

        return res.status(200).json({
            success: true,
            count: contacts.length,
            contacts
        });

    } catch (error) {
        console.error("Get Contacts Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch inquiries."
        });
    }
};


// GET: Single inquiry (Admin)
export const getContactById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID."
            });
        }

        const [contacts] = await db.execute(
            "SELECT * FROM contacts WHERE id = ?",
            [id]
        );

        if (contacts.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Inquiry not found."
            });
        }

        return res.status(200).json({
            success: true,
            contact: contacts[0]
        });

    } catch (error) {
        console.error("Get Contact Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch inquiry."
        });
    }
};


// PATCH: Update inquiry status (Admin)
export const updateContactStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID."
            });
        }

        const allowedStatuses = ["new", "read", "replied"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid inquiry status."
            });
        }

        const [result] = await db.execute(
            "UPDATE contacts SET status = ? WHERE id = ?",
            [status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Inquiry not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Inquiry status updated successfully."
        });

    } catch (error) {
        console.error("Update Contact Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update inquiry status."
        });
    }
};


// DELETE: Remove inquiry (Admin)
export const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID."
            });
        }

        const [result] = await db.execute(
            "DELETE FROM contacts WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Inquiry not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Inquiry deleted successfully."
        });

    } catch (error) {
        console.error("Delete Contact Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete inquiry."
        });
    }
};
