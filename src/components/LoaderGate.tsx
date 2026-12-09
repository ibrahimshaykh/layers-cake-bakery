"use client";

import { useCallback, useState } from "react";
import Loader from "./Loader";

/** Shows the opening curtain once per page load, then removes it from the DOM. */
export default function LoaderGate() {
  const [done, setDone] = useState(false);
  const finish = useCallback(() => setDone(true), []);
  return done ? null : <Loader onDone={finish} />;
}
