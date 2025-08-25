import { gql } from '@apollo/client';

export const GET_CONTENT_LIST = gql`
    query {
        response: getContent {
            ... on Response {
                header {
                    requestRefId
                    responseCode
                    responseMessage
                    customerMessage
                    timestamp
                }
                body {
                    content {
                        id
                        title
                        description
                        coverImageUrl
                        category
                        milestones {
                            id
                            title
                            description
                            mediaUrls
                            items {
                                id
                                itemName
                                storeName
                                storeLink
                                createdAt
                                updatedAt
                            }
                        }
                        creator {
                            id
                            firstName
                            lastName
                            username
                            profilePictureUrl
                        }
                        watchCount
                        isWatching
                        updatedAt
                    }
                }
            }
            ... on ErrorResponse {
                status
                statusText
                body {
                    message
                    success
                }
            }
        }
    }
`;

export const GET_CONTENT_DETAILS = gql`
    query ($input: GetContentByIDInput!) {
        response: getContentByID(input: $input) {
            ... on GetContentByID {
                header {
                    requestRefId
                    responseCode
                    responseMessage
                    customerMessage
                    timestamp
                }
                body {
                    id
                    title
                    description
                    coverImageUrl
                    category
                    milestones {
                        id
                        title
                        description
                        mediaUrls
                        items {
                            id
                            itemName
                            storeName
                            storeLink
                            createdAt
                            updatedAt
                        }
                    }
                    creator {
                        id
                        firstName
                        lastName
                        username
                        profilePictureUrl
                    }
                    watchCount
                    isWatching
                    updatedAt
                }
            }
            ... on ErrorResponse {
                status
                statusText
                body {
                    message
                    success
                }
            }
        }
    }
`;
