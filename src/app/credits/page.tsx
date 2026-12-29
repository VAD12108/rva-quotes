import { photos } from "@/lib/photos";

import { seoFor } from "@/lib/seo";

export const metadata = {
  title: seoFor("/credits").title,
  description: seoFor("/credits").description,
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  return (
    <main className="legal" id="content">
      <div className="wrap">
        <h1>Photo credits</h1>
        <p>
          These photographs show Richmond, Virginia. Each file was resized and compressed for this site. Licenses
          that require attribution are credited below, with a link to the source and the license.
        </p>
        <ul className="credit-list">
          {Object.values(photos).map((photo) => (
            <li key={photo.id}>
              <strong>{photo.title}</strong>
              <span>
                {photo.author}. {photo.license}.{" "}
                <a href={photo.sourceUrl}>Source</a>
                {" · "}
                <a href={photo.licenseUrl}>License</a>
                . {photo.changes}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
