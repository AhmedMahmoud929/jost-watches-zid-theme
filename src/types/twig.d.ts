declare module 'twig' {
  interface Twig {
    cache: (enabled: boolean) => void;
    extendFunction: (name: string, func: (...args: any[]) => any) => void;
    extendFilter: (name: string, filter: (value: any, ...args: any[]) => any) => void;
  }
  
  const twig: Twig;
  export = twig;
}
