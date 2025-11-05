export interface LenisInstance {
  scrollTo: (target: HTMLElement, options?: { duration?: number; offset?: number }) => void;
}