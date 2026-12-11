import { useMemo } from "react";
import Page from "virtual:ds-page";
import { imageUrl } from "./assets/images";
import "./App.css";

const BACKDROP_IMAGES = [
  "img-lakeside-hero",
  "img-sunlit-desert-retreat",
  "img-malibu-stay-photo",
  "img-a-frame-forest-cabin",
  "img-mid-century-pool-house",
  "img-woodland-hideaway",
  "img-desert-adobe-casita",
  "img-lakeside-cabin",
  "img-countryside-guesthouse",
];

export default function App() {
  const backdropSrc = useMemo(() => {
    const pick = BACKDROP_IMAGES[Math.floor(Math.random() * BACKDROP_IMAGES.length)] ?? "img-lakeside-hero";
    return imageUrl(pick);
  }, []);

  return (
    <div className="app-shell">
      {backdropSrc && (
        <div className="app-shell__backdrop" aria-hidden="true">
          <img src={backdropSrc} alt="" className="app-shell__backdrop-img" />
          <div className="app-shell__backdrop-scrim" />
          <div className="app-shell__backdrop-tint" />
        </div>
      )}
      <div className="app-canvas">
        <Page />
      </div>
    </div>
  );
}
