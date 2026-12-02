
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";

export async function GET() {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const redirectUri = process.env.GOOGLE_REDIRECT_URI;
    if (!clientId || !redirectUri) {
        return new NextResponse(
            "Missing Google OAuth environment variables",
            { status: 500 }
        );
    }
    const scope = "openid email profile";
    const state = randomUUID();
    const googleUrl = new URL(
        "https://accounts.google.com/o/oauth2/v2/auth"
    );

    googleUrl.searchParams.set("client_id", clientId);
    googleUrl.searchParams.set("redirect_uri", redirectUri);
    googleUrl.searchParams.set("response_type", "code");
    googleUrl.searchParams.set("scope", scope);
    googleUrl.searchParams.set("state", state);

    const response = NextResponse.redirect(googleUrl);

    response.cookies.set("oauth_state", state, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 600,
    });
    return response;
}
