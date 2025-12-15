import { useEffect } from "react";

export const useTitle = (title) => {
  useEffect(() => {
    document.title = `${title} | Shopping List`;
  }, [title]);

  return null;
};
