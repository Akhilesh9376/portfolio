import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  connected: boolean;
  connectTimer: number;
}

export default function AnimatedNetworkBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Get theme colors
    const getThemeColors = () => {
      const isDark = document.documentElement.classList.contains("dark");
      return {
        nodeColor: isDark ? "rgba(167, 139, 250, 0.6)" : "rgba(124, 58, 237, 0.5)",
        lineColor: isDark ? "rgba(139, 92, 246, 0.2)" : "rgba(147, 51, 234, 0.15)",
        pulseColor: isDark ? "rgba(6, 182, 212, 0.4)" : "rgba(59, 130, 246, 0.3)",
      };
    };

    // Initialize nodes
    const nodes: Node[] = [];
    const nodeCount = 15;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: Math.random() * 2 + 1.5,
        connected: Math.random() > 0.5,
        connectTimer: Math.random() * 100,
      });
    }

    const connectionDistance = 150;
    const connectionStrengthThreshold = 0.7;
    let animationId: number;

    const animate = () => {
      const colors = getThemeColors();

      ctx.fillStyle = "transparent";
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw nodes
      nodes.forEach((node, index) => {
        // Update position
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off walls
        if (node.x - node.radius < 0 || node.x + node.radius > canvas.width) {
          node.vx *= -1;
          node.x = Math.max(node.radius, Math.min(canvas.width - node.radius, node.x));
        }
        if (node.y - node.radius < 0 || node.y + node.radius > canvas.height) {
          node.vy *= -1;
          node.y = Math.max(node.radius, Math.min(canvas.height - node.radius, node.y));
        }

        // Update connection state
        node.connectTimer += 1;
        if (node.connectTimer > 150) {
          node.connected = Math.random() > connectionStrengthThreshold;
          node.connectTimer = 0;
        }

        // Draw connections to nearby nodes
        for (let i = index + 1; i < nodes.length; i++) {
          const other = nodes[i];
          const dx = other.x - node.x;
          const dy = other.y - node.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance && node.connected && other.connected) {
            const opacity = (1 - distance / connectionDistance) * 0.4;
            ctx.strokeStyle = colors.lineColor.replace("0.2", opacity.toString());
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      });

      // Draw nodes
      nodes.forEach((node) => {
        // Node glow when connected
        if (node.connected) {
          ctx.fillStyle = colors.pulseColor;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 3, 0, Math.PI * 2);
          ctx.fill();
        }

        // Main node
        ctx.fillStyle = colors.nodeColor;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();

        // Node outline
        ctx.strokeStyle = colors.nodeColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.stroke();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{
        mixBlendMode: "screen",
        opacity: 0.8,
      }}
    />
  );
}
