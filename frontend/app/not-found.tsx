import Link from "next/link";
import { Shield, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center text-purple-200">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-700 to-rose-500 text-white mb-4 shadow-xl">
        <Shield className="h-8 w-8" />
      </div>
      <h1 className="text-4xl font-extrabold text-white mb-2">404 - Page Not Found</h1>
      <p className="text-sm text-purple-300/70 max-w-md mb-6">
        The safety destination or resource you requested could not be found or has moved.
      </p>
      <Link
        href="/"
        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-6 py-3 text-sm font-bold text-white shadow-lg"
      >
        <Home className="h-4 w-4" />
        <span>Return to SHE-SAFE Home</span>
      </Link>
    </div>
  );
}
