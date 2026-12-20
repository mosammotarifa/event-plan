import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { customSession } from "better-auth/plugins";
import { getMongoClient } from "@/lib/mongodb";
import { resolveUserRole } from "@/lib/auth-helpers";

const client = getMongoClient();
const db = client.db("event-plan");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_ID_CLIENT,
    },
    github: {
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_ID_CLIENT,
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: false,
      },
      phone: {
        type: "string",
        required: false,
        defaultValue: "",
      },
      address: {
        type: "string",
        required: false,
        defaultValue: "",
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => ({
          data: {
            ...user,
            role: resolveUserRole(user),
          },
        }),
      },
    },
  },
  plugins: [
    customSession(async ({ user, session }) => ({
      user: {
        ...user,
        role: resolveUserRole(user),
      },
      session,
    })),
  ],
  database: mongodbAdapter(db, {
    client,
  }),
});
