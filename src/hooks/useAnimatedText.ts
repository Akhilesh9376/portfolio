import { useState, useEffect } from "react";

export function useAnimatedText(text: string, speed: number = 150) {
  const [displayedText, setDisplayedText] = useState("");
  const [isBuilding, setIsBuilding] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (isBuilding) {
      if (displayedText.length < text.length) {
        timeout = setTimeout(() => {
          setDisplayedText((prev) => prev + text[prev.length]);
        }, speed);
      } else {
        timeout = setTimeout(() => {
          setIsBuilding(false);
        }, 800);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText((prev) => prev.slice(0, -1));
        }, speed);
      } else {
        timeout = setTimeout(() => {
          setIsBuilding(true);
        }, 400);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isBuilding, text, speed]);

  return displayedText;
}
