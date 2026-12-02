import {GoogleUserProps, OAuthProvider, UserProps,} from "@/types";

export async function exchangeGoogleCode(code: string): Promise<string> {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const redirectUri = process.env.GOOGLE_REDIRECT_URI;

    if (!clientId || !clientSecret || !redirectUri) {
        throw new Error("Error with authenticating 3");
    }

    const body = new URLSearchParams({grant_type: "authorization_code", code, client_id: clientId, client_secret: clientSecret,
        redirect_uri: redirectUri,});

    const res = await fetch(
        "https://oauth2.googleapis.com/token",
        {
            method: "POST",
            headers: {"Content-Type": "application/x-www-form-urlencoded",},
            body: body.toString(),
            cache: "no-store",
        }
    );

    const data = await res.json();
    return data.access_token as string;
}

export async function getGoogleUser(
    accessToken: string
): Promise<UserProps | undefined> {
    const res = await fetch(
        "https://openidconnect.googleapis.com/v1/userinfo",
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
            cache: "no-store",
        }
    );

    if (!res.ok) {
        return undefined;
    }

    const data = (await res.json()) as GoogleUserProps;

    return {
        name: data.name,
        username: data.email.split("@")[0],
        picture: data.picture,
        email: data.email,
        provider: OAuthProvider.Google,
    };
}
