declare module '*.glb' {
  const value: number;
  export default value;
}

declare module '*.fbx' {
  const value: number;
  export default value;
}

declare module 'three/examples/jsm/loaders/FBXLoader' {
  import { AnimationClip, Loader, Object3D } from 'three';
  export class FBXLoader extends Loader {
    constructor(manager?: any);
    load(
      url: string,
      onLoad: (object: Object3D) => void,
      onProgress?: (event: ProgressEvent) => void,
      onError?: (event: ErrorEvent) => void
    ): void;
    parse(
      data: ArrayBuffer,
      path: string
    ): Object3D & { animations?: AnimationClip[] };
  }
}
