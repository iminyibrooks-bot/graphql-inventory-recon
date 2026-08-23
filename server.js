const { ApolloServer, gql } = require('apollo-server');
const fs = require('fs');

const typeDefs = gql(fs.readFileSync('./schema.graphql', { encoding: 'utf-8' }));

const products = [
    { id: '1', name: 'gloves', price: 10.99 },
    { id: '2', name: 'nike air max', price: 19.99 },
    { id: '3', name: 'nike sb dunks', price: 5.99 },
    ];
let stockCache = {};

function pollWarehouseAPI() {
  products.forEach(p => {
    const simulatedStock = Math.floor(Math.random() * 50);
    stockCache[p.id] = simulatedStock;
  });
  console.log("stock updated at " + new Date().toISOString());
}

pollWarehouseAPI();
setInterval(pollWarehouseAPI, 5 * 60 * 1000);

    const resolvers = {
    Query: {
        products: () => products,
        product: (parent, args) => products.find(item => item.id === args.id),
        stock: (_, { id }) => stockCache[id] || null,
    },
};

const server = new ApolloServer({ typeDefs, resolvers });
server.listen().then(({ url }) => {
    console.log(`🚀  Server ready at ${url}`);
});