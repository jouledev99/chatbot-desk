import { Request, Response, NextFunction } from "express";
import { JwtPlugin } from "../../config/plugins/jwt.plugin";
import { UserModel } from "../../data/mongo";
import { Types } from "mongoose";

export async function requireAuthenticated(req: Request, res: Response, next: NextFunction) {
    try {
        const match = /^Bearer\s+(\S+)$/i.exec(req.get("Authorization") || "");
        if (!match) return res.status(401).json({ error: "Authentication required" });
        const payload = await JwtPlugin.validateToken(match[1]) as { id?: string } | null;
        if (!payload || typeof payload.id !== "string" || !Types.ObjectId.isValid(payload.id)) {
            return res.status(401).json({ error: "Invalid session" });
        }
        const user = await UserModel.findById(payload.id).select("rol state").lean();
        if (!user || !user.state) return res.status(401).json({ error: "Invalid session" });
        res.locals.authenticatedRole = user.rol;
        next();
    } catch (error) {
        next(error);
    }
}

export function requireAdministrator(_req: Request, res: Response, next: NextFunction) {
    if (!["adminRole", "superRole"].includes(res.locals.authenticatedRole)) {
        return res.status(403).json({ error: "Insufficient permissions" });
    }
    next();
}
