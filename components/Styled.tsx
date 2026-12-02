"use client";

import styled from "styled-components";
import Link from "next/link";
import Image from "next/image";

export const Page = styled.main`
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px;
`;

export const Card = styled.div`
    width: 100%;
    max-width: 420px;
    padding: 36px;
    background: antiquewhite;
    text-align: center;
`;

export const Heading = styled.h1`
    margin-bottom: 12px;
    color: #171717;
    font-size: 24px;
`;

export const Subheading = styled.p`
    margin-bottom: 28px;
    color: gray;
    font-size: 16px;
`;

export const GoogleButton = styled(Link)`
    display: inline-block;
    color: red;
    font-size: 15px;
`;

export const ProfileCard = styled(Card)`
    max-width: 480px;
`;

export const ProfileHeading = styled.h2`
    margin-bottom: 24px;
    color: #171717;
    font-size: 24px;
`;

export const ProfileImage = styled(Image)`
    object-fit: cover;
`;

export const ProfileDetails = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 20px;
    color: gray;
    font-size: 15px;
`;

export const ProfileName = styled.p`
    color: #171717;
    font-size: 20px;
`;

export const ProfileEmail = styled.p`
    color: gray;
`;
