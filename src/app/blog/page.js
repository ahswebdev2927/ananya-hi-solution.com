import BlogsPage from "../blogs/page";

export const metadata = {
  alternates: {
    canonical: "/blogs",
  },
};

export default function BlogLegacyPage() {
  return <BlogsPage />;
}
