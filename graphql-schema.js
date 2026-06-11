import { buildSchema, GraphQLError } from 'graphql'

export const typeDefs = `
  type User {
    id: ID!
    name: String!
    email: String!
    role: String!
    active: Boolean!
  }

  type Product {
    id: ID!
    name: String!
    price: Float!
    category: String!
  }

  type Order {
    id: ID!
    productId: ID!
    quantity: Int!
    total: Float!
    status: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    health: String!
    users(role: String, active: Boolean): [User!]!
    user(id: ID!): User
    products: [Product!]!
    product(id: ID!): Product
    me: User
    slowMessage: String!
  }

  type Mutation {
    login(email: String!, password: String!): AuthPayload!
    createUser(name: String!, email: String!, role: String): User!
    updateUser(id: ID!, name: String, email: String, role: String, active: Boolean): User
    deleteUser(id: ID!): Boolean!
    createOrder(productId: ID!, quantity: Int): Order!
  }
`

export function createRootValue(store) {
  const { users, products, credentials } = store

  const getToken = (context) => {
    const auth = context?.req?.headers?.authorization
    if (!auth?.startsWith('Bearer ')) return null
    return auth.slice(7)
  }

  const requireAuth = (context) => {
    const token = getToken(context)
    if (token !== 'sandbox-jwt-token-demo') {
      throw new GraphQLError('Unauthorized', { extensions: { code: 'UNAUTHENTICATED' } })
    }
    return { id: 'demo-1', email: credentials.email, name: 'Demo User', role: 'admin', active: true }
  }

  return {
    health: () => 'ok',

    users: (_root, { role, active }) => {
      let result = [...users]
      if (role) result = result.filter((u) => u.role === role)
      if (active !== undefined) result = result.filter((u) => u.active === active)
      return result
    },

    user: (_root, { id }) => users.find((u) => u.id === id) ?? null,

    products: () => products,

    product: (_root, { id }) => products.find((p) => p.id === id) ?? null,

    me: (_root, _args, context) => requireAuth(context),

    slowMessage: () =>
      new Promise((resolve) => {
        setTimeout(() => resolve('Slow GraphQL response ready'), 2000)
      }),

    login: (_root, { email, password }) => {
      if (!email || !password) {
        throw new GraphQLError('Email and password are required', { extensions: { code: 'BAD_USER_INPUT' } })
      }
      if (email !== credentials.email || password !== credentials.password) {
        throw new GraphQLError('Invalid credentials', { extensions: { code: 'UNAUTHENTICATED' } })
      }
      return {
        token: 'sandbox-jwt-token-demo',
        user: { id: 'demo-1', email, name: 'Demo User', role: 'admin', active: true },
      }
    },

    createUser: (_root, { name, email, role = 'user' }) => {
      if (!name || !email) {
        throw new GraphQLError('Name and email are required', { extensions: { code: 'BAD_USER_INPUT' } })
      }
      if (users.some((u) => u.email === email)) {
        throw new GraphQLError('Email already exists', { extensions: { code: 'CONFLICT' } })
      }
      const user = { id: String(Date.now()), name, email, role, active: true }
      users.push(user)
      return user
    },

    updateUser: (_root, { id, ...fields }) => {
      const idx = users.findIndex((u) => u.id === id)
      if (idx === -1) {
        throw new GraphQLError('User not found', { extensions: { code: 'NOT_FOUND' } })
      }
      users[idx] = { ...users[idx], ...Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined)) }
      return users[idx]
    },

    deleteUser: (_root, { id }) => {
      const idx = users.findIndex((u) => u.id === id)
      if (idx === -1) {
        throw new GraphQLError('User not found', { extensions: { code: 'NOT_FOUND' } })
      }
      users.splice(idx, 1)
      return true
    },

    createOrder: (_root, { productId, quantity = 1 }) => {
      const product = products.find((p) => p.id === productId)
      if (!product) {
        throw new GraphQLError('Product not found', { extensions: { code: 'NOT_FOUND' } })
      }
      if (quantity < 1) {
        throw new GraphQLError('Quantity must be >= 1', { extensions: { code: 'BAD_USER_INPUT' } })
      }
      return {
        id: `ord-${Date.now()}`,
        productId,
        quantity,
        total: product.price * quantity,
        status: 'confirmed',
      }
    },
  }
}

export function createGraphQL(store) {
  return {
    schema: buildSchema(typeDefs),
    rootValue: createRootValue(store),
  }
}
