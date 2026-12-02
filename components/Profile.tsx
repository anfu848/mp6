"use client";

import { UserProps } from "@/types";

import {Page, ProfileCard, ProfileHeading, ProfileImage, ProfileDetails, ProfileName, ProfileEmail,} from "@/components/Styled";

export default function ProfileDisplay({user,}: { user: UserProps; }) {
    return (
        <Page>
            <ProfileCard>
                <ProfileHeading>Your Information</ProfileHeading>
                <ProfileImage
                    src={user.picture}
                    alt="Profile picture"
                    width={140}
                    height={140}
                />
                <ProfileDetails>
                    <ProfileName>{user.name}</ProfileName>
                    <p>@{user.username}</p>
                    <ProfileEmail>{user.email}</ProfileEmail>
                </ProfileDetails>
            </ProfileCard>
        </Page>
    );
}
