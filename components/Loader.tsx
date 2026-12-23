import { loaderScript } from "../lib/loader-script";
import InlineScript from "./InlineScript";

const letters = (word: string) =>
  [...word].map((ch, i) => (
    <i key={i} suppressHydrationWarning>
      {ch}
    </i>
  ));

/**
 * The loading screen: the name in scrambled letters, sitting exactly where the
 * hero will show it. When loading is done the letters settle and the edge moves
 * in from the right. It stays hidden
 * unless its script runs, so the page never depends on it.
 * It must come right after the hero, because the script measures the heading.
 */
export default function Loader() {
  return (
    <>
      <div className="loader" aria-hidden="true">
        <div className="panel" suppressHydrationWarning />
        <div className="ink">
          <p className="loader__name" suppressHydrationWarning>
            {letters("Dhiren")} <span>{letters("Gilson")}</span>
          </p>
          <p className="loader__foot">
            <span className="loader__what" suppressHydrationWarning />
            <span className="loader__count" suppressHydrationWarning />
          </p>
        </div>
      </div>
      <InlineScript html={loaderScript} />
    </>
  );
}
