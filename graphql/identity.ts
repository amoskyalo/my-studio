import { gql } from '@apollo/client';

export const USER_AUTH = gql`
    mutation HandleAuth($input: AuthInputs!, $type: AllowedAuthType!) {
        response: handleAuth(input: $input, type: $type) {
            ... on LoginResponse {
                success
                message
                loginData: data {
                    token
                    refreshToken
                }
            }
            ... on RegisterResponse {
                success
                message
                registerData: data
            }
            ... on ErrorResponse {
                status
                statusText
                error: body {
                    message
                    success
                }
            }
        }
    }
`;

export const GET_USER_PROFILE = gql`
    query {
        response: getProfile {
            success
            message
            data {
                id
                firstName
                lastName
                username
                email
                bio
                dateOfBirth
                profilePictureUrl
                linksUrl
                isVerified
                isActive
            }
        }
    }
`;

export const OTP_VERIFY = gql`
    mutation HandleOTP($input: VerifyOTPInput!, $type: AllowedOTPType!) {
        response: handleOTP(input: $input, type: $type) {
            ... on OTPResponse {
                success
                message
                data
            }
            ... on ErrorResponse {
                status
                statusText
                error: body {
                    message
                    success
                }
            }
        }
    }
`;
