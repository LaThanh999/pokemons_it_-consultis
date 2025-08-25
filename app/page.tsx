import { Suspense } from "react";
import PokemonListServer from "@/app/components/PokemonListServer";
import Spinner from "@/app/components/Spinner";

export default function Home() {
  return (
    <div className="font-sans min-h-screen bg-gray-50 dark:bg-gray-900">
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen">
          <Spinner />
        </div>
      }>
        <PokemonListServer />
      </Suspense>
    </div>
  );
}
