import { Canvas } from "@react-three/fiber";
import Scene from "./components/Scene";
import { ScrollControls } from "@react-three/drei";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


const App = () => {
  const mouseStick = useRef(null);
  const bottomDiv = useRef(null);
  const topDiv = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      mouseStick.current,
      { y: 10 },
      { y: 0, duration: 1, yoyo: true, repeat: -1, ease: "none" },
    );

    
    let tl = gsap.timeline({
      defaults: { ease: "power3.out", duration: 1 },
    
    });
    tl.from(topDiv.current, {
      opacity: 0,
      y: -10,
    });
    tl.from(bottomDiv.current, {
      opacity: 0,
      y: 10,
    });
  }, []);
  return (
    <main className="w-full h-dvh relative">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ScrollControls pages={10} damping={1}>
          <Scene />
        </ScrollControls>
      </Canvas>
      <div
        ref={bottomDiv}
        className="absolute bottom-4 w-full h-10 pointer-events-none text-center"
      >
        <div className="relative flex items-center justify-center">
          <span
            ref={mouseStick}
            className="inline-block w-px h-3 bg-black absolute left-1/2 -translate-x-1/2 -top-1"
          ></span>
          <span className="inline-block border rounded-full w-4 h-6"></span>
        </div>
        <span className="text-xs opacity-80 font-light mt-2 tracking-widest font-mono uppercase">
          Scroll to fly
        </span>
      </div>
      <div
        ref={topDiv}
        className="absolute top-4 w-full flex items-center justify-between px-6"
      >
        <div>
          <h1 className="uppercase text-sm tracking-widest font-mono">Atmos</h1>
        </div>
        <div>
          <h2 className="uppercase text-sm tracking-widest font-mono">MENU</h2>
        </div>
      </div>
    </main>
  );
};

export default App;
