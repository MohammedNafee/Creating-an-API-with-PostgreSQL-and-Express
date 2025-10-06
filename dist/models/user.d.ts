export type User = {
    id: number;
    username: string;
    password_hash: string;
};
export declare class UserStore {
    index(): Promise<User[]>;
    hashPassword(password: string): Promise<string>;
    create(user: User): Promise<User>;
    authenticate(username: string, password: string): Promise<User | null>;
}
//# sourceMappingURL=user.d.ts.map