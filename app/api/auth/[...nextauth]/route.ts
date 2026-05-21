import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";

const handler = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ profile }) {
      // ONLY ALLOW YOUR ACCOUNT

      if (profile?.login === "cabarroso") {
        return true;
      }

      return false;
    },
  },
});

export { handler as GET, handler as POST };
