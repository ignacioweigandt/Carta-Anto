"use client";

import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import LoveLetter from "./components/LoveLetter";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}
      {!isLoading && <LoveLetter />}
    </>
  );
}
