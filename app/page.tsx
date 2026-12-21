export const metadata = {
  title: "Disposable Test Site",
  openGraph: {
    title: "Disposable Test Site",
    description:
      "A small, real site used for Ava's Phase 1 end-to-end remediation test.",
    type: "website",
    url: "/",
  },
};

export default function Home() {
  return (
    <main>
      <h1>Welcome to the disposable test site</h1>
      <p>A small, real site used for Ava&apos;s Phase 1 end-to-end remediation test.</p>
    </main>
  );
}
