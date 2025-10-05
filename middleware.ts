import { withAuth } from "next-auth/middleware";

export default withAuth(
  function middleware(req) {
    // Add additional protection logic here if needed
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Protect all routes except auth and public pages
        if (req.nextUrl.pathname.startsWith('/auth')) {
          return true;
        }
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/upload/:path*",
    "/profile/:path*",
    "/api/notes/:path*",
    "/api/payment/:path*"
  ]
};