export enum OAuthProvider {
    Google = "Google",
}

export type GoogleUserProps = {
    id: string;
    email: string;
    verified_email: boolean;
    name: string;
    given_name: string;
    family_name: string;
    picture: string;
    hd: string;
};

export type UserProps = {
    name: string;
    username: string;
    picture: string;
    email?: string;
    provider: OAuthProvider;
};