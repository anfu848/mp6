"use client";

import {Page, Card, Heading, Subheading, GoogleButton,
} from "@/components/Styled";

export default function Home() {
    return (
        <Page>
            <Card>
                <Heading>Welcome!</Heading>
                <Subheading>Sign in with your Google account.</Subheading>

                <GoogleButton href="/auth/login">
                    Sign in with Google
                </GoogleButton>
            </Card>
        </Page>
    );
}
