import { useEffect } from "react";

/** 2A: the tour page is an exact static replica of fugees.com/pages/tour served from public/tour. */
export default function TourRedirect() {
  useEffect(() => {
    window.location.href = "/tour/index.html";
  }, []);
  return null;
}
