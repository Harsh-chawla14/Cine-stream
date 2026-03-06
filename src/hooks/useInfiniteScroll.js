import { useEffect } from "react";

export default function useInfiniteScroll(callback) {

  useEffect(() => {

    const handleScroll = () => {

      const bottom =
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 500;

      if (bottom) {
        callback();
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, [callback]);

}