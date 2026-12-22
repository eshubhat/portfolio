
import { useEffect, useState } from "react";
import {
  getVisitorCount,
  recordVisitor,
} from "../services/visitorCounter.ts";

type VisitorCountState = {
  total: number | null;
  status: "loading" | "success" | "error";
};

export function useVisitorCount() {
  const [state, setState] = useState<VisitorCountState>({
    total: null,
    status: "loading",
  });

  useEffect(() => {
    let active = true;

    async function loadCount() {
      try {
        const result = await recordVisitor();

        if (!Number.isSafeInteger(result.total) || result.total < 0) {
          throw new Error("Invalid visitor count");
        }

        if (active) {
          setState({
            total: result.total,
            status: "success",
          });
        }
      } catch {
        try {
          const result = await getVisitorCount();

          if (!Number.isSafeInteger(result.total) || result.total < 0) {
            throw new Error("Invalid visitor count");
          }

          if (active) {
            setState({
              total: result.total,
              status: "success",
            });
          }
        } catch {
          if (active) {
            setState({
              total: null,
              status: "error",
            });
          }
        }
      }
    }

    void loadCount();

    return () => {
      active = false;
    };
  }, []);

  return state;
}
