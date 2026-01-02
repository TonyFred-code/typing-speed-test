import { useState } from "react";
import Loader from "./components/Loader.jsx";
import useFetchPassages from "./helpers/useFetchPassages.jsx";

export default function App() {
  const { loading, error } = useFetchPassages();
  const [hideLoader, setHideLoader] = useState(false);

  const shouldShowLoader = loading || !hideLoader;

  if (error) return <div>{error} occurred while loading page passages</div>;

  return (
    <>
      {shouldShowLoader && (
        <Loader
          loading={shouldShowLoader}
          onComplete={() => setHideLoader(true)}
        />
      )}
      <div
        className={`${shouldShowLoader ? "opacity-0 pointer-events-none" : "opacity-100  pointer-events-auto"} text-neutral-0  bg-neutral-900 min-h-screen justify-center py-6 px-3 transition-opacity duration-700`}
      >
        loaded
      </div>
    </>
  );
}
