import db from "../config/db.js";
import {
    serviceCatalog,
    CUSTOM_SERVICE
} from "../constants/serviceCatalog.js";

const toSlug = (text) =>
    String(text)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

// Single source for division data (shared by summary + divisions endpoints).
// The "custom requirement" option is a form helper, not a real service.
export const buildDivisions = () =>
    Object.entries(serviceCatalog).map(([name, services]) => {
        const list = (Array.isArray(services) ? services : []).filter(
            (service) => service !== CUSTOM_SERVICE
        );
        return {
            name,
            slug: toSlug(name),
            serviceCount: list.length,
            services: list
        };
    });

// GET /api/admin/dashboard/summary
// One request for everything the Overview page shows.
export const getDashboardSummary = async (req, res) => {
    try {
        const [blogResult, inquiryResult, recentResult] = await Promise.all([
            db.execute(
                `SELECT
                    COUNT(*) AS total,
                    COALESCE(SUM(status = 'published'), 0) AS published
                 FROM blogs`
            ),
            db.execute(
                `SELECT
                    COUNT(*) AS total,
                    COALESCE(SUM(status = 'new'), 0) AS open_count
                 FROM contacts`
            ),
            db.execute(
                `SELECT
                    id, source, name, email, division, service,
                    custom_service_requirement, status, created_at
                 FROM contacts
                 ORDER BY created_at DESC, id DESC
                 LIMIT 4`
            )
        ]);

        const blogStats = blogResult[0][0];
        const inquiryStats = inquiryResult[0][0];
        const divisions = buildDivisions().map(
            ({ name, slug, serviceCount }) => ({ name, slug, serviceCount })
        );

        return res.status(200).json({
            success: true,
            summary: {
                divisions: {
                    total: divisions.length,
                    totalServices: divisions.reduce(
                        (sum, d) => sum + d.serviceCount,
                        0
                    ),
                    items: divisions
                },
                blogs: {
                    total: Number(blogStats.total),
                    published: Number(blogStats.published)
                },
                inquiries: {
                    total: Number(inquiryStats.total),
                    open: Number(inquiryStats.open_count),
                    recent: recentResult[0]
                }
                // caseStudies: add a COUNT(*) here once a case_studies table exists.
            }
        });
    } catch (error) {
        console.error("Dashboard Summary Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load dashboard summary."
        });
    }
};

// GET /api/admin/divisions
export const getDivisions = (req, res) => {
    const divisions = buildDivisions();

    return res.status(200).json({
        success: true,
        total: divisions.length,
        totalServices: divisions.reduce((sum, d) => sum + d.serviceCount, 0),
        divisions
    });
};
