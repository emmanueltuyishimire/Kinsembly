import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

interface RouterContextValue {
  pathname: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: "/",
  hash: "",
  navigate: () => {},
});

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const trimmed = path.replace(/\/+$/, "");
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function scrollToTarget(hash: string) {
  if (hash) {
    const id = hash.replace(/^#/, "");
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    });
    return;
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePath(
      typeof window !== "undefined" ? window.location.pathname : "/"
    ),
    hash: typeof window !== "undefined" ? window.location.hash : "",
  }));

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      const nextHash = window.location.hash;
      setLocationState({ pathname: nextPath, hash: nextHash });
      scrollToTarget(nextHash);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === "undefined") return;

    if (to.startsWith("http://") || to.startsWith("https://") || to.startsWith("mailto:")) {
      window.open(to, "_blank", "noopener,noreferrer");
      return;
    }

    const url = new URL(to, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const nextHash = url.hash;

    if (
      nextPath !== normalizePath(window.location.pathname) ||
      nextHash !== window.location.hash
    ) {
      window.history.pushState({}, "", `${nextPath}${nextHash}`);
      setLocationState({ pathname: nextPath, hash: nextHash });
    }

    scrollToTarget(nextHash);
  }, []);

  return (
    <RouterContext.Provider
      value={{
        pathname: locationState.pathname,
        hash: locationState.hash,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate, pathname } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(event);
    }
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === "_blank"
    ) {
      return;
    }
    if (
      to.startsWith("http://") ||
      to.startsWith("https://") ||
      to.startsWith("mailto:")
    ) {
      return;
    }

    event.preventDefault();
    navigate(to);
  };

  const isActive =
    to === "/"
      ? pathname === "/"
      : pathname === normalizePath(to) ||
        pathname.startsWith(`${normalizePath(to)}/`);

  return (
    <a
      href={to}
      onClick={handleClick}
      aria-current={isActive ? "page" : undefined}
      {...rest}
    >
      {children}
    </a>
  );
}
