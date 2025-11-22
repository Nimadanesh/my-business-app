import { RefObject } from "react";

export const useScrollToCenter = (
  containerRef: RefObject<HTMLDivElement | null>,
  dataAttribute: string = "data-id",
) => {
  const scrollToCenter = (elementId: string) => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const element = container.querySelector(`[${dataAttribute}="${elementId}"]`);

    if (!element) return;

    const containerWidth = container.clientWidth;
    const elementLeft = (element as HTMLElement).offsetLeft;
    const elementWidth = (element as HTMLElement).offsetWidth;
    const scrollLeft = elementLeft - containerWidth / 2 + elementWidth / 2;

    container.scrollTo({
      left: scrollLeft,
      behavior: "smooth",
    });
  };

  return scrollToCenter;
};
