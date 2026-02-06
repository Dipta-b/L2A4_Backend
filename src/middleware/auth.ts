import { NextFunction, Request, Response } from "express";
import { auth as betterAuth } from '../lib/auth'



export enum Role {
    USER = "USER",
    ADMIN = "ADMIN",
    PROVIDER = "PROVIDER"
}

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                email: string;
                role: string;
                image?: string;
                emailVerified: boolean;
            }
        }
    }
}

const auth = (...roles: Role[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const session = await betterAuth.api.getSession({

                headers: req.headers as Record<string, string>

            })

            console.log("SESSION USER 👉", session?.user);

            console.log(session, "cookies", cookieStore.getAll())
            if (!session || !session.user || !session.user.emailVerified) {
                return res.status(401).json({ message: 'Unauthorized' });
            }

            req.user = {
                id: session.user.id,
                email: session.user.email,
                role: session.user.role as string,
                image: session.user.image as string | undefined,
                emailVerified: session.user.emailVerified
            }

            if (roles.length && !roles.includes(req.user.role as Role)) {
                return res.status(403).json({ message: 'Forbidden user' });
            }

            next();
        } catch (error: any) {
            return res.status(500).json({ message: 'Internal server error' });
        }

    }
}

export default auth;