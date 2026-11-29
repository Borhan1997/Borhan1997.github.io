import { Component } from "react";

// Cheap one-off probe: can this browser create a WebGL context at all?
let cached;
const hasWebGL = () => {
  if (cached !== undefined) return cached;
  try {
    const c = document.createElement("canvas");
    cached = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    cached = false;
  }
  return cached;
};

// Wraps a react-three-fiber <Canvas>. Without WebGL (or if the canvas throws
// while rendering) it shows `fallback` instead of unmounting the whole app.
export default class CanvasGuard extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.warn("3D canvas disabled:", error);
  }

  render() {
    if (this.state.failed || !hasWebGL()) return this.props.fallback ?? null;
    return this.props.children;
  }
}
