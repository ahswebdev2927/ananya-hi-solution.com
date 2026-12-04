export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    alternates: {
      canonical: `/services/${id}`,
    },
  };
}

export default function ServiceDetailLayout({ children }) {
  return children;
}
