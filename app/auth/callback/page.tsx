
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProfileDisplay from "@/components/Profile";
import { exchangeGoogleCode, getGoogleUser } from "@/provider/oauth";

export default async function GoogleProfile({searchParams,}: {
    searchParams: Promise<{ code?: string; error?: string; state?: string; }>; }) {
    const { code, error, state } = await searchParams;

    const cookieStore = await cookies();
    const savedState = cookieStore.get("oauth_state")?.value;

    if (!state || !savedState || state !== savedState) {
        return redirect("/");
    }

    if (error || !code) {
        return redirect("/");
    }

    let accessToken: string;

    try {
        accessToken = await exchangeGoogleCode(code);
    } catch (err) {
        console.error("Google token exchange failed:", err);
        return redirect("/");
    }

    let user;
    try {
        user = await getGoogleUser(accessToken);
    } catch (err) {
        console.error("Google user retrieval failed:", err);
        return redirect("/");
    }
    if (!user) {
        return redirect("/");
    }
    return <ProfileDisplay user={user} />;
}
