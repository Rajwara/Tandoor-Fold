import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="section" style={{ paddingTop: "130px" }}>
        <div className="wrap article">
          <h1 className="title" style={{ marginBottom: "24px" }}>
            Privacy Policy
          </h1>
          <p>
            This is a placeholder page. Have your own privacy policy written for your business and the places where it
            operates, then add it here.
          </p>
        </div>
      </section>
    </>
  );
}
