"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createStudioRoom,
  roomEntranceDuration,
  roomRiseDuration,
} from "./studio-room";
import styles from "./studio.module.css";

const direction = new THREE.Vector3(20, 16.4, 20).normalize();
const horizontal = new THREE.Vector3(direction.z, 0, -direction.x).normalize();
const vertical = new THREE.Vector3().crossVectors(direction, horizontal);
const roomCorners = [
  [-5.32, -0.53, -5.32],
  [-5.32, -0.53, 5.32],
  [5.32, -0.53, -5.32],
  [5.32, -0.53, 5.32],
  [-5.32, 6.05, -5.32],
  [-5.32, 6.05, 5.32],
  [5.32, 6.05, -5.32],
].map((corner) => new THREE.Vector3(...corner));
const horizontalBounds = roomCorners.map((corner) => corner.dot(horizontal));
const verticalBounds = roomCorners.map((corner) => corner.dot(vertical));
const bounds = {
  width: Math.max(...horizontalBounds) - Math.min(...horizontalBounds),
  height: Math.max(...verticalBounds) - Math.min(...verticalBounds),
  centerY: (Math.max(...verticalBounds) + Math.min(...verticalBounds)) / 2,
};

const focusFraming = {
  about: { width: 3.55, height: 4.95, zoom: 2.1, mobileHeight: 4.65 },
  projects: { width: 5, height: 3.8, zoom: 2.4, mobileHeight: 2.55 },
  contact: { width: 2.45, height: 1.9, zoom: 2.8, mobileHeight: 1.7 },
};

const cameraDuration = 1100;
const themeDuration = 900;
const hoverDuration = 250;
const pressDuration = 120;
const lerp = THREE.MathUtils.lerp;

function easeInOut(t) {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
}

function progress(animation, now, duration, reduced) {
  return reduced
    ? 1
    : THREE.MathUtils.clamp((now - animation.start) / duration, 0, 1);
}

function createScene(
  host,
  homeFrame,
  panelBounds,
  tooltip,
  initial,
  callbacks,
) {
  let renderer;
  let room;
  const scene = new THREE.Scene();
  const canvas = document.createElement("canvas");
  try {
    const options = {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    };
    const context = canvas.getContext("webgl2", options);
    if (!context) return null;
    renderer = new THREE.WebGLRenderer({ ...options, canvas, context });
    room = createStudioRoom(scene, initial.mobile);
  } catch {
    renderer?.dispose();
    return null;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const anchor = new THREE.Vector3();
  const target = new THREE.Vector3();
  const hoveredAmounts = { about: 0, projects: 0, contact: 0, lamp: 0 };
  const ids = Object.keys(hoveredAmounts);

  let state = initial;
  let size = { width: 0, height: 0 };
  let view = { x: 0, y: 0, scale: 1 };
  let cameraMove = null;
  let nightMix = Number(state.night);
  let themeChange = null;
  let hoverChange = null;
  let lampPress = null;
  let raf = 0;
  let invalidated = true;
  let ambientSeconds = 0;
  let lastFrame = 0;
  let entranceStart = null;
  let entrancePhase = "waiting";
  let available = true;
  let drawn = false;
  let pointerObject = null;
  let gesture = null;
  let shadowDirty = true;

  function frameView() {
    const viewport = host.getBoundingClientRect();
    const fit = homeFrame.getBoundingClientRect();
    const { width, height } = size;
    const homeScale = Math.max(
      0.1,
      Math.min(
        (fit.width * 0.94) / bounds.width,
        (fit.height * 0.9) / bounds.height,
        99,
      ),
    );
    let left = fit.left - viewport.left;
    let right = fit.right - viewport.left;
    let top = fit.top - viewport.top;
    let bottom = fit.bottom - viewport.top;
    let centerX = 0;
    let centerY = bounds.centerY;
    let scale = homeScale;

    if (state.focus) {
      const panel = panelBounds.getBoundingClientRect();
      const subject = room.objects[state.focus].focus;
      const framing = focusFraming[state.focus];
      if (state.mobile) {
        bottom = Math.min(bottom, panel.top - viewport.top - 12);
        top = Math.max(10, Math.min(top, bottom - 70));
      } else {
        right = Math.min(right, panel.left - viewport.left - 22);
        left = Math.min(left, 38);
      }

      scale = Math.max(
        0.1,
        Math.min(
          homeScale * framing.zoom,
          (Math.max(24, right - left) * 0.9) / framing.width,
          (Math.max(24, bottom - top) * 0.92) /
            (state.mobile ? framing.mobileHeight : framing.height),
        ),
      );
      centerX = subject.dot(horizontal);
      centerY = subject.dot(vertical);
    }

    return {
      x: centerX + (width - left - right) / (2 * scale),
      y: centerY + (top + bottom - height) / (2 * scale),
      scale,
    };
  }

  function aim(instant) {
    if (!size.width || !size.height) return;
    const next = frameView();
    if (instant || state.reducedMotion) {
      view = next;
      cameraMove = null;
    } else {
      cameraMove = { from: view, to: next, start: performance.now() };
    }
  }

  function setEntrance(phase) {
    if (entrancePhase === phase) return;
    entrancePhase = phase;
    callbacks.onEntrance(phase);
  }

  function animateEntrance(now) {
    if (!state.enter || entrancePhase === "done") return;
    if (state.reducedMotion) {
      room.pose(roomEntranceDuration);
      shadowDirty = true;
      setEntrance("done");
      return;
    }
    if (entranceStart === null) entranceStart = now;
    const elapsed = Math.min(now - entranceStart, roomEntranceDuration);
    room.pose(elapsed);
    shadowDirty = true;

    if (elapsed >= roomEntranceDuration) setEntrance("done");
    else setEntrance(elapsed >= roomRiseDuration ? "furniture" : "rising");
  }

  function advanceCamera(now) {
    if (!cameraMove) return;
    const phase = progress(
      cameraMove,
      now,
      cameraDuration,
      state.reducedMotion,
    );
    const mix = easeInOut(phase);
    const { from, to } = cameraMove;
    view = {
      x: lerp(from.x, to.x, mix),
      y: lerp(from.y, to.y, mix),
      scale: lerp(from.scale, to.scale, mix),
    };
    if (phase === 1) cameraMove = null;
  }

  function advanceTheme(now) {
    if (!themeChange) return;
    const phase = progress(
      themeChange,
      now,
      themeDuration,
      state.reducedMotion,
    );
    nightMix = lerp(themeChange.from, themeChange.to, easeInOut(phase));
    room.light(nightMix);
    if (phase === 1) themeChange = null;
  }

  function advanceHover(now) {
    if (!hoverChange) return;
    const phase = progress(
      hoverChange,
      now,
      hoverDuration,
      state.reducedMotion,
    );
    const mix = 1 - (1 - phase) ** 3;
    for (const id of ids) {
      const value = lerp(
        hoverChange.from[id],
        Number(state.highlighted === id),
        mix,
      );
      if (!state.reducedMotion && Math.abs(hoveredAmounts[id] - value) > 0.005)
        shadowDirty = true;
      hoveredAmounts[id] = value;
    }
    if (phase === 1) hoverChange = null;
  }

  function draw(now) {
    raf = 0;
    if (!available || document.hidden) return;
    if (!size.width || !size.height) return;

    const entering = state.enter && entrancePhase !== "done";
    const ambient =
      state.enter && entrancePhase === "done" && !state.reducedMotion;
    const changing =
      entering || cameraMove || themeChange || hoverChange || lampPress;
    if (
      !invalidated &&
      ambient &&
      !changing &&
      now - lastFrame < (state.mobile ? 37 : 30)
    ) {
      requestDraw();
      return;
    }
    invalidated = false;

    if (ambient && lastFrame)
      ambientSeconds += Math.min((now - lastFrame) / 1000, 0.075);
    lastFrame = now;
    animateEntrance(now);
    advanceCamera(now);
    advanceTheme(now);
    advanceHover(now);
    for (const id of ids)
      room.hover(id, hoveredAmounts[id], nightMix, state.reducedMotion);

    if (lampPress) {
      const phase = progress(
        lampPress,
        now,
        pressDuration,
        state.reducedMotion,
      );
      room.press(Math.sin(Math.PI * phase));
      shadowDirty = true;
      if (phase === 1) lampPress = null;
    }

    const settled = entrancePhase === "done";
    room.ambient(
      ambientSeconds,
      nightMix,
      state.reducedMotion || !settled,
      settled,
      renderer.getPixelRatio(),
    );

    target
      .copy(horizontal)
      .multiplyScalar(view.x)
      .addScaledVector(vertical, view.y);
    camera.position.copy(target).addScaledVector(direction, 32.8);
    camera.lookAt(target);
    camera.left = -size.width / 2;
    camera.right = size.width / 2;
    camera.top = size.height / 2;
    camera.bottom = -size.height / 2;
    camera.zoom = view.scale;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    renderer.shadowMap.needsUpdate = shadowDirty;
    shadowDirty = false;
    renderer.render(scene, camera);

    const object = room.objects[state.highlighted];
    tooltip.dataset.visible = Boolean(object && state.enter);
    if (object) {
      anchor.copy(object.label);
      object.item.localToWorld(anchor).project(camera);
      const margin = tooltip.offsetWidth / 2 + 8;
      const x = THREE.MathUtils.clamp(
        ((anchor.x + 1) * size.width) / 2,
        margin,
        Math.max(margin, size.width - margin),
      );
      const y = THREE.MathUtils.clamp(
        ((1 - anchor.y) * size.height) / 2,
        tooltip.offsetHeight + 8,
        size.height - 8,
      );
      tooltip.style.left = x + "px";
      tooltip.style.top = y + "px";
    }

    if (!drawn) {
      drawn = true;
      callbacks.onStatus("ready");
    }

    if (
      cameraMove ||
      themeChange ||
      hoverChange ||
      lampPress ||
      (state.enter && (entrancePhase !== "done" || !state.reducedMotion))
    ) {
      requestDraw();
    } else {
      lastFrame = 0;
    }
  }

  function requestDraw(force = false) {
    invalidated ||= force;
    if (!raf && available && !document.hidden)
      raf = requestAnimationFrame(draw);
  }

  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (width === 0 || height === 0) return;
    const density = Math.min(
      window.devicePixelRatio || 1,
      state.mobile ? 1.3 : 1.65,
    );
    if (
      width !== size.width ||
      height !== size.height ||
      density !== renderer.getPixelRatio()
    ) {
      size = { width, height };
      renderer.setPixelRatio(density);
      renderer.setSize(width, height, false);
      shadowDirty = true;
    }
    aim(true);
    requestDraw(true);
  }

  function pick(event) {
    if (!drawn || !state.enter || !available) return null;
    const rect = canvas.getBoundingClientRect();
    ndc.set(
      (2 * (event.clientX - rect.left)) / rect.width - 1,
      1 - (2 * (event.clientY - rect.top)) / rect.height,
    );
    ray.setFromCamera(ndc, camera);
    return (
      ray.intersectObjects(room.hotspots, false)[0]?.object.userData.id ?? null
    );
  }

  function hover(id) {
    if (pointerObject === id) return;
    pointerObject = id;
    canvas.style.cursor = id ? "pointer" : "";
    callbacks.onHover(id);
  }

  function allowed(id) {
    return id === "lamp" || !state.focus || id === state.focus;
  }

  function move(event) {
    if (event.pointerType === "touch") return;
    const id = pick(event);
    hover(allowed(id) ? id : null);
  }

  function down(event) {
    if (
      event.button !== 0 ||
      !event.isPrimary ||
      !drawn ||
      !state.enter ||
      !available
    )
      return;
    gesture = {
      id: pick(event),
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  }

  function up(event) {
    if (gesture?.pointerId !== event.pointerId) return;
    const { id, x, y } = gesture;
    gesture = null;
    if (
      Math.hypot(event.clientX - x, event.clientY - y) >= 12 ||
      pick(event) !== id
    )
      return;

    if (id && allowed(id)) {
      if (id === "lamp") {
        lampPress = { start: performance.now() };
        requestDraw(true);
      }
      callbacks.onSelect(id);
    } else if (!id && state.focus) {
      callbacks.onSelect("floor");
    }
  }

  function leave() {
    gesture = null;
    hover(null);
  }

  function onVisibility() {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      lastFrame = 0;
    } else {
      requestDraw(true);
    }
  }

  function lost(event) {
    event.preventDefault();
    available = false;
    drawn = false;
    canvas.style.visibility = "hidden";
    tooltip.dataset.visible = false;
    cancelAnimationFrame(raf);
    raf = 0;
    lastFrame = 0;
    leave();
    callbacks.onStatus("unavailable");
  }

  function restored() {
    available = true;
    // Three recreates its internal shadows during context restoration.
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;
    shadowDirty = true;
    canvas.style.visibility = "";
    resize();
  }

  const listeners = {
    pointermove: move,
    pointerdown: down,
    pointerup: up,
    pointerleave: leave,
    pointercancel: leave,
    webglcontextlost: lost,
    webglcontextrestored: restored,
  };
  for (const [name, listener] of Object.entries(listeners))
    canvas.addEventListener(name, listener);
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("resize", resize);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  observer.observe(homeFrame);
  observer.observe(panelBounds);
  host.prepend(canvas);
  room.light(nightMix);
  room.pose(state.reducedMotion ? roomEntranceDuration : 0);
  resize();

  return {
    update(next) {
      const focusChanged = next.focus !== state.focus;
      const densityChanged = next.mobile !== state.mobile;
      const motionChanged = next.reducedMotion !== state.reducedMotion;
      if (next.night !== state.night) {
        themeChange = {
          from: nightMix,
          to: Number(next.night),
          start: performance.now(),
        };
      }
      if (next.highlighted !== state.highlighted) {
        hoverChange = { from: { ...hoveredAmounts }, start: performance.now() };
      }
      state = next;
      if (densityChanged) resize();
      else if (focusChanged || motionChanged) aim(!drawn || next.reducedMotion);
      if (focusChanged && !allowed(pointerObject)) hover(null);
      if (motionChanged) shadowDirty = true;
      requestDraw(true);
    },
    dispose() {
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      for (const [event, listener] of Object.entries(listeners))
        canvas.removeEventListener(event, listener);
      room.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}

export default function StudioCanvas({
  homeFrame,
  panelBounds,
  focus,
  mobile,
  highlighted,
  labels,
  night,
  reducedMotion,
  enter,
  onStatus,
  onEntrance,
  onHover,
  onSelect,
}) {
  const host = useRef(null);
  const tooltip = useRef(null);
  const engine = useRef(null);
  const callbacks = useRef({ onStatus, onEntrance, onHover, onSelect });
  const initial = useRef({
    focus,
    mobile,
    highlighted,
    night,
    reducedMotion,
    enter,
  });

  useEffect(() => {
    callbacks.current = { onStatus, onEntrance, onHover, onSelect };
  }, [onStatus, onEntrance, onHover, onSelect]);

  useEffect(() => {
    const scene = createScene(
      host.current,
      homeFrame.current,
      panelBounds.current,
      tooltip.current,
      initial.current,
      {
        onStatus: (value) => callbacks.current.onStatus(value),
        onEntrance: (phase) => callbacks.current.onEntrance(phase),
        onHover: (value) => callbacks.current.onHover(value),
        onSelect: (value) => callbacks.current.onSelect(value),
      },
    );
    engine.current = scene;
    if (!scene) callbacks.current.onStatus("unavailable");
    return () => scene?.dispose();
  }, [homeFrame, panelBounds]);

  useEffect(() => {
    engine.current?.update({
      focus,
      mobile,
      highlighted,
      night,
      reducedMotion,
      enter,
    });
  }, [focus, mobile, highlighted, night, reducedMotion, enter]);

  return (
    <div
      ref={host}
      className={styles.canvas}
      data-present={enter}
      aria-hidden="true"
    >
      <span ref={tooltip} className={styles.tooltip}>
        {labels[highlighted]}
      </span>
    </div>
  );
}
