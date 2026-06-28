import { useEffect, useRef } from "react";
import { useScroll, useTransform } from "motion/react";

export function ScrollBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll();
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, 134]);

  useEffect(() => {
    // Preload images
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= 134; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `/frames/ezgif-frame-${paddedIndex}.jpg`;
      images.push(img);
    }
    imagesRef.current = images;

    const render = (index: number) => {
      // Clamp index between 1 and 134
      const safeIndex = Math.min(Math.max(Math.round(index), 1), 134);
      const img = imagesRef.current[safeIndex - 1];
      const canvas = canvasRef.current;
      
      if (canvas && canvas.getContext) {
        const ctx = canvas.getContext("2d");
        if (ctx && img && img.complete && img.naturalWidth > 0) {
          const canvasRatio = canvas.width / canvas.height;
          const imgRatio = img.width / img.height;
          let drawWidth = canvas.width;
          let drawHeight = canvas.height;
          let offsetX = 0;
          let offsetY = 0;

          if (canvasRatio > imgRatio) {
            drawHeight = canvas.width / imgRatio;
            offsetY = (canvas.height - drawHeight) / 2;
          } else {
            drawWidth = canvas.height * imgRatio;
            offsetX = (canvas.width - drawWidth) / 2;
          }

          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
      }
    };

    // Draw the first frame when loaded
    if (imagesRef.current[0].complete) {
      render(1);
    } else {
      imagesRef.current[0].onload = () => {
        render(1);
      };
    }

    // Listen to changes in the motion value
    const unsubscribe = frameIndex.on("change", (latest) => {
      // Request animation frame for smooth rendering
      requestAnimationFrame(() => render(latest));
    });

    const handleResize = () => {
      if (canvasRef.current) {
        // High DPI canvas support
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * dpr;
        canvasRef.current.height = window.innerHeight * dpr;
        
        const ctx = canvasRef.current.getContext("2d");
        if (ctx) ctx.scale(dpr, dpr);
        
        // Use inline styles to correct physical size
        canvasRef.current.style.width = `${window.innerWidth}px`;
        canvasRef.current.style.height = `${window.innerHeight}px`;
        
        render(frameIndex.get());
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
    };
  }, [frameIndex]);

  return (
    <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full object-cover blur-md opacity-90 scale-105"
      />
    </div>
  );
}
