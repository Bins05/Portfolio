import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadGltf = (url: string): Promise<GLTF> =>
    new Promise((resolve, reject) => {
      loader.load(url, resolve, undefined, reject);
    });

  const loadCharacter = async (): Promise<GLTF | null> => {
    let blobUrl: string | undefined;

    try {
      const encryptedBlob = await decryptFile("/models/character.enc", "Character3D#@");
      blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));
      const gltf = await loadGltf(blobUrl);
      const character = gltf.scene;

      await renderer.compileAsync(character, camera, scene);
      character.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        child.castShadow = false;
        child.receiveShadow = false;
        child.frustumCulled = true;
      });

      setCharTimeline(character, camera);
      setAllTimeline();
      character.getObjectByName("footR")?.position.setY(3.36);
      character.getObjectByName("footL")?.position.setY(3.36);
      dracoLoader.dispose();
      return gltf;
    } catch (error) {
      console.error("Unable to load the 3D model", error);
      return null;
    } finally {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    }
  };

  return { loadCharacter };
};

export default setCharacter;
