"use client";

export default function GlobalError({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    // global-error must include html and body tags
    <html>
      <body>
        <h2>Something went wrong!</h2>
        <h2>{error.message}</h2>
        <button onClick={() => retry()}>Try again</button>
      </body>
    </html>
  );
}