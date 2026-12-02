import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import ProfileDisplay from "@/components/Profile";
import {
    exchangeGoogleCode,
    getGoogleUser,
} from "@/provider/oauth";

export default async function GoogleProfile({searchParams,}: {
    searchParams: Promise<{ code?: string; error?: string; state?: string;
    }>;
}) {
    const { code, error, state } = await searchParams;
    const cookieStore = await cookies();
    const savedState = cookieStore.get("oauth_state")?.value;

    if (!state || !savedState || state !== savedState) {
        console.error("Error with authenticating");
        redirect("/");
    }

    if (error || !code) {
        console.error("Error with authenticating 2");
        redirect("/");
    }

    try {
        const accessToken = await exchangeGoogleCode(code);
        const user = await getGoogleUser(accessToken);

        return <ProfileDisplay user={user} />;

    } catch (err) {
        console.error("Google OAuth error:", err);
        redirect("/");
    }
}
