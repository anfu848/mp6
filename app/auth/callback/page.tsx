import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProfileDisplay from "@/components/Profile";
import {
    exchangeGoogleCode,
    getGoogleUser,
} from "@/provider/oauth";
export default async function GoogleProfile({
                                                searchParams,
                                            }: {
    searchParams: Promise<{
        code?: string;
        error?: string;
        state?: string;
    }>;
}) {
    const { code, error, state } = await searchParams;

    const cookieStore = await cookies();
    const savedState = cookieStore.get("oauth_state")?.value;

    if (!state || !savedState || state !== savedState) {
        redirect("/");
    }

    if (error || !code) {
        redirect("/");
    }

    cookieStore.delete("oauth_state");
    try {
        const accessToken = await exchangeGoogleCode(code);
        const user = await getGoogleUser(accessToken);

        if (!user) {
            redirect("/");
        }
        return <ProfileDisplay user={user} />;
    } catch (err) {
        console.error("Google OAuth error:", err);
        redirect("/");
    }
}
