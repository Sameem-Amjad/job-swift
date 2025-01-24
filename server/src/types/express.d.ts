import Profile from "../modules/users/user/user.model";

declare module "express-serve-static-core"{
    interface Request{
        user?: any
    }
    interface Response {
        customProperty?: string;
    }
}