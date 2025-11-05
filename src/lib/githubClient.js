// import { ApolloClient, InMemoryCache, gql } from "@apollo/client";

// const client = new ApolloClient({
//   uri: "https://api.github.com/graphql",
//   headers: {
//     Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
//   },
//   cache: new InMemoryCache(),
// });

// export const GET_REPOS = gql`
//   {
//     search(query: "stars:>0", type: REPOSITORY, first: 100) {
//       edges {
//         node {
//           ... on Repository {
//             name
//             owner {
//               login
//             }
//             stargazerCount
//           }
//         }
//       }
//     }
//   }
// `;

// export default client;

import { ApolloClient, InMemoryCache, HttpLink, gql } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://api.github.com/graphql",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    },
  }),
  cache: new InMemoryCache(),
});

export const GET_REPOS = gql`
  {
    search(query: "stars:>0", type: REPOSITORY, first: 100) {
      edges {
        node {
          ... on Repository {
            name
            owner {
              login
            }
            stargazerCount
          }
        }
      }
    }
  }
`;

export default client;
