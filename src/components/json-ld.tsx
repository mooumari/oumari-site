/**
 * Structured data for search engines. Rendered as a plain script tag rather
 * than through next/script so it is present in the static HTML — crawlers read
 * the markup, not the hydrated page.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // The payload is built from our own content, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
