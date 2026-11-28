declare module "vanta/dist/vanta.fog.min" {
  interface VantaFogOptions {
    el: HTMLElement | string;
    THREE?: unknown;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    highlightColor?: number;
    midtoneColor?: number;
    lowlightColor?: number;
    baseColor?: number;
    blurFactor?: number;
    speed?: number;
    zoom?: number;
  }

  interface VantaInstance {
    setOptions: (options: Partial<VantaFogOptions>) => void;
    resize: () => void;
    destroy: () => void;
  }

  const VantaFog: (options: VantaFogOptions) => VantaInstance;
  export default VantaFog;
}
