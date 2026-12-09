// Cached so prerendering is allowed; refreshes when the cache is revalidated.
export default async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
