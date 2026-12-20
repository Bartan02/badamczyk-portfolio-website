import Lenis from "lenis";

if (!window.matchMedia("(pointer: coarse)").matches) {
  new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: "vertical",
    gestureOrientation: "vertical",
    smoothWheel: true,
    wheelMultiplier: 1.0,
    touchMultiplier: 1.5,
    infinite: false,
    anchors: true,
    autoRaf: true,
  });
}
