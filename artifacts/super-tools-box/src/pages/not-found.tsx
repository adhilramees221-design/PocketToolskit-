import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-xl text-center">
      <h1 className="text-3xl font-bold mb-4">Page not found</h1>
      <p className="text-muted-foreground mb-8">
        The page may have moved, or the address may have a typing mistake.
      </p>
      <p className="flex justify-center gap-6">
        <Link href="/" className="text-primary underline">Go to the home page</Link>
        <Link href="/tools" className="text-primary underline">See all tools</Link>
      </p>
    </div>
  );
}
