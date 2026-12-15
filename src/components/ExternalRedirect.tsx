import { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";

/**
 * Sends the browser to another site, keeping the matched sub-path and query.
 * Used for /blacklink/dashboard/* now that the dashboard lives at
 * blacklink.anoneurx.com.
 */
const ExternalRedirect = ({ to }: { to: string }) => {
  const rest = useParams()["*"] ?? "";
  const { search } = useLocation();

  useEffect(() => {
    window.location.replace(new URL(`${rest}${search}`, to).toString());
  }, [rest, search, to]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">
      Opening the Black Link dashboard…
    </div>
  );
};

export default ExternalRedirect;
