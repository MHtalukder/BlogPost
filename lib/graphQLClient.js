import { GraphQLClient } from "graphql-request";

export const getClient = () => {
  const client = new GraphQLClient(
    "https://gql.hashnode.com/?source=legacy-api-page"
  );
  return client;
};
