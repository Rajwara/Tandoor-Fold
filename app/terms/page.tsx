import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <>
      <section className="section" style={{ paddingTop: "130px" }}>
        <div className="wrap article">
          <h1 className="title" style={{ marginBottom: "24px" }}>
            Terms of Use
          </h1>
          <p>
            This is a placeholder page. Have your own terms of use written for your business and the places where it
            operates, then add it here.
          </p>
        </div>
      </section>
    </>
  );
}
