import { app, placeholder } from "@/content/text";

// Temporary page, so the frame can be seen. Task 3.1 replaces it with the real Home screen.
export default function Home() {
  return (
    <>
      <h1 className="font-poster text-title uppercase">{app.name}</h1>
      <p className="font-hand text-hand text-rust">{app.tagline}</p>
      <div className="mt-section bg-card p-inner shadow-hard">
        <h2 className="font-poster text-heading uppercase">
          {placeholder.title}
        </h2>
        <p>{placeholder.body}</p>
      </div>
    </>
  );
}
