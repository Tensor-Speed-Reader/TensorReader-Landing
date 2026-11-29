var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/landing/layout/MotionToggle/MotionToggleController.ts
function safeGetStorage(key) {
  try {
    return typeof window !== "undefined" && window.localStorage ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}
function safeSetStorage(key, val) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, val);
    }
  } catch {
  }
}
var _MotionToggleController = class _MotionToggleController {
  constructor() {
    __publicField(this, "motionBtn", null);
    __publicField(this, "gyroBtn", null);
    __publicField(this, "jumpToTopBtn", null);
    __publicField(this, "host", null);
    __publicField(this, "isReduced", false);
    __publicField(this, "lastScrollY", 0);
    __publicField(this, "isScrollTicking", false);
    __publicField(this, "lengthyTimeout");
    _MotionToggleController.instance = this;
    this.motionBtn = document.getElementById("btn-motion-toggle");
    this.gyroBtn = document.getElementById("btn-gyro-toggle");
    this.jumpToTopBtn = document.getElementById("btn-jump-to-top");
    this.host = document.querySelector(".accessibility-btns-host");
    if (typeof window !== "undefined") {
      window.__MOTION_CONTROLLER__ = this;
    }
    this.initInputCapability();
    this.initMotionState();
    this.bindEvents();
    this.initScrollDynamics();
  }
  static getInstance() {
    return _MotionToggleController.instance;
  }
  /**
   * Check if the primary input device is a coarse touch screen without hover support
   */
  static isTouchDevice() {
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    }
    return false;
  }
  /**
   * Static query to check current motion state anywhere in the application
   */
  static isReducedMotion() {
    if (typeof document !== "undefined") {
      const attr = document.documentElement.getAttribute(_MotionToggleController.ROOT_ATTR);
      if (attr === "true") return true;
      if (attr === "false") return false;
    }
    const saved = safeGetStorage(_MotionToggleController.STORAGE_KEY);
    if (saved === "disabled") return true;
    if (saved === "enabled") return false;
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  }
  /**
   * Register a listener callback for motion state mutations
   */
  static addMotionListener(callback) {
    _MotionToggleController.listeners.add(callback);
    return () => {
      _MotionToggleController.listeners.delete(callback);
    };
  }
  initInputCapability() {
    if (typeof document === "undefined") return;
    const syncCapability = () => {
      const isTouch = _MotionToggleController.isTouchDevice();
      document.documentElement.setAttribute("data-input-mode", isTouch ? "touch" : "pointer");
      if (isTouch && isDeviceTiltSupported()) {
        document.documentElement.setAttribute("data-gyro-available", "true");
      } else {
        document.documentElement.removeAttribute("data-gyro-available");
      }
    };
    syncCapability();
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      const mq = window.matchMedia("(hover: none) and (pointer: coarse)");
      mq.addEventListener?.("change", syncCapability);
    }
  }
  /**
   * Determine initial motion state based on localStorage or OS preferences
   */
  initMotionState() {
    const savedPref = safeGetStorage(_MotionToggleController.STORAGE_KEY);
    if (savedPref === "disabled") {
      this.isReduced = true;
    } else if (savedPref === "enabled") {
      this.isReduced = false;
    } else {
      const osReduced = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.isReduced = osReduced;
    }
    this.applyMotionState(this.isReduced, false);
  }
  syncGyroButton(active) {
    if (!this.gyroBtn) return;
    this.gyroBtn.classList.toggle("is-gyro-active", active);
    this.gyroBtn.setAttribute("aria-pressed", active ? "true" : "false");
    this.gyroBtn.setAttribute("aria-label", active ? "Disable tilt parallax" : "Enable tilt parallax");
    this.gyroBtn.setAttribute("title", active ? "Disable tilt parallax" : "Enable tilt parallax");
  }
  /**
   * Bind click and keyboard toggle events
   */
  bindEvents() {
    if (this.gyroBtn) {
      this.gyroBtn.addEventListener("click", () => {
        if (this.isReduced) return;
        if (isDeviceTiltEnabled()) {
          disableDeviceTilt();
          this.syncGyroButton(false);
        } else {
          void enableDeviceTilt().then((granted) => {
            this.syncGyroButton(granted);
          });
        }
      });
    }
    if (!this.motionBtn) return;
    this.motionBtn.addEventListener("click", () => {
      this.toggleMotion();
    });
    if (this.jumpToTopBtn) {
      this.jumpToTopBtn.addEventListener("click", () => {
        if (typeof window !== "undefined") {
          window.scrollTo({
            top: 0,
            behavior: "smooth"
          });
        }
      });
    }
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      mediaQuery.addEventListener?.("change", (e) => {
        const hasSaved = safeGetStorage(_MotionToggleController.STORAGE_KEY) !== null;
        if (!hasSaved) {
          this.applyMotionState(e.matches, false);
        }
        if (this.lengthyTimeout) clearTimeout(this.lengthyTimeout);
        this.motionBtn?.classList.toggle("timed-out", false);
        this.lengthyTimeout = setTimeout(() => {
          this.motionBtn?.classList.add("timed-out");
        }, 1e4);
      });
      this.lengthyTimeout = setTimeout(() => {
        this.motionBtn?.classList.add("timed-out");
      }, 1e4);
    }
  }
  /**
   * Toggle between motion enabled and motion paused
   */
  toggleMotion() {
    const nextState = !this.isReduced;
    this.applyMotionState(nextState, true);
  }
  /**
   * Apply motion state to DOM, attributes, and notify listeners
   */
  applyMotionState(reduced, persist = true) {
    this.isReduced = reduced;
    if (typeof document !== "undefined") {
      if (reduced) {
        document.documentElement.setAttribute(_MotionToggleController.ROOT_ATTR, "true");
        disableDeviceTilt();
        this.syncGyroButton(false);
      } else {
        document.documentElement.removeAttribute(_MotionToggleController.ROOT_ATTR);
      }
    }
    if (persist) {
      safeSetStorage(
        _MotionToggleController.STORAGE_KEY,
        reduced ? "disabled" : "enabled"
      );
    }
    if (this.motionBtn) {
      if (reduced) {
        this.motionBtn.classList.add("is-paused");
        this.motionBtn.setAttribute("aria-pressed", "true");
        this.motionBtn.setAttribute("aria-label", "Resume page motion and animations");
        this.motionBtn.setAttribute("title", "Resume page motion");
      } else {
        this.motionBtn.classList.remove("is-paused");
        this.motionBtn.setAttribute("aria-pressed", "false");
        this.motionBtn.setAttribute("aria-label", "Pause page motion and animations");
        this.motionBtn.setAttribute("title", "Pause page motion");
      }
    }
    _MotionToggleController.listeners.forEach((cb) => {
      try {
        cb(reduced);
      } catch (err) {
        console.warn("[MotionToggleController] Listener error:", err);
      }
    });
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent(":motion-change", {
          detail: { isReduced: reduced }
        })
      );
    }
  }
  initScrollDynamics() {
    if (typeof window === "undefined" || !this.host) return;
    this.lastScrollY = window.scrollY || 0;
    this.handleScrollUpdate();
    window.addEventListener(
      "scroll",
      () => {
        if (!this.isScrollTicking) {
          this.isScrollTicking = true;
          const raf = typeof window.requestAnimationFrame === "function" ? (cb) => window.requestAnimationFrame(cb) : (cb) => setTimeout(cb, 16);
          raf(() => {
            this.handleScrollUpdate();
            this.isScrollTicking = false;
          });
        }
      },
      { passive: true }
    );
  }
  handleScrollUpdate(customScrollY) {
    if (!this.host) return;
    const currentScrollY = customScrollY !== void 0 ? customScrollY : (typeof window !== "undefined" ? window.scrollY : 0) || 0;
    const delta = currentScrollY - this.lastScrollY;
    if (currentScrollY <= 60) {
      this.host.classList.add("is-top-scrolled");
      this.host.classList.remove("is-scrolled-down", "is-scrolling-down");
    } else {
      this.host.classList.remove("is-top-scrolled");
      this.host.classList.add("is-scrolled-down");
      if (delta > 8) {
        this.host.classList.add("is-scrolling-down");
        this.host.classList.remove("is-scrolling-up");
      } else if (delta < -8) {
        this.host.classList.remove("is-scrolling-down");
        this.host.classList.add("is-scrolling-up");
      }
    }
    this.lastScrollY = currentScrollY;
  }
};
__publicField(_MotionToggleController, "STORAGE_KEY", "tensorreader_motion");
__publicField(_MotionToggleController, "ROOT_ATTR", "data-reduce-motion");
__publicField(_MotionToggleController, "listeners", /* @__PURE__ */ new Set());
__publicField(_MotionToggleController, "instance", null);
var MotionToggleController = _MotionToggleController;

// src/landing/controllers/SectionParallaxController.ts
var tiltListeners = /* @__PURE__ */ new Set();
var tiltEnabled = false;
var tiltState = { x: 0, y: 0, active: false };
var tiltBaselineBeta = null;
var tiltBaselineGamma = null;
var tiltHandler = null;
function clampUnit(value) {
  return value < -1 ? -1 : value > 1 ? 1 : value;
}
function notifyTiltListeners() {
  const snapshot = { ...tiltState };
  tiltListeners.forEach((cb) => {
    try {
      cb(snapshot);
    } catch {
    }
  });
}
function isDeviceTiltSupported() {
  return typeof window !== "undefined" && "DeviceOrientationEvent" in window;
}
function isDeviceTiltEnabled() {
  return tiltEnabled;
}
function subscribeDeviceTilt(cb) {
  tiltListeners.add(cb);
  cb({ ...tiltState });
  return () => {
    tiltListeners.delete(cb);
  };
}
async function enableDeviceTilt() {
  if (!isDeviceTiltSupported()) return false;
  if (tiltEnabled) return true;
  const orientationCtor = window.DeviceOrientationEvent;
  if (orientationCtor && typeof orientationCtor.requestPermission === "function") {
    try {
      const result = await orientationCtor.requestPermission();
      if (result !== "granted") {
        return false;
      }
    } catch {
      return false;
    }
  }
  tiltBaselineBeta = null;
  tiltBaselineGamma = null;
  tiltEnabled = true;
  tiltHandler = (e) => {
    if (!tiltEnabled || e.beta === null || e.gamma === null || !Number.isFinite(e.beta) || !Number.isFinite(e.gamma)) {
      return;
    }
    if (tiltBaselineBeta === null || tiltBaselineGamma === null) {
      tiltBaselineBeta = e.beta;
      tiltBaselineGamma = e.gamma;
    }
    const normX = clampUnit((e.gamma - tiltBaselineGamma) / 25);
    const normY = clampUnit((e.beta - tiltBaselineBeta) / 25);
    tiltState = {
      x: tiltState.x + (normX - tiltState.x) * 0.18,
      y: tiltState.y + (normY - tiltState.y) * 0.18,
      active: true
    };
    notifyTiltListeners();
  };
  window.addEventListener("deviceorientation", tiltHandler, { passive: true });
  tiltState = { ...tiltState, active: true };
  notifyTiltListeners();
  return true;
}
function disableDeviceTilt() {
  if (tiltHandler && typeof window !== "undefined") {
    window.removeEventListener("deviceorientation", tiltHandler);
  }
  tiltHandler = null;
  tiltEnabled = false;
  tiltBaselineBeta = null;
  tiltBaselineGamma = null;
  tiltState = { x: 0, y: 0, active: false };
  notifyTiltListeners();
}
var _SectionParallaxController = class _SectionParallaxController {
  constructor(options) {
    __publicField(this, "section");
    __publicField(this, "layer");
    __publicField(this, "scrollYRate");
    __publicField(this, "scrollXRate");
    __publicField(this, "mouseXRate");
    __publicField(this, "mouseYRate");
    __publicField(this, "parallaxType");
    __publicField(this, "waveSpeed");
    __publicField(this, "waveFrequency");
    __publicField(this, "wavePhase");
    __publicField(this, "mobileScrollScale");
    __publicField(this, "mobileWaveScale");
    __publicField(this, "mobileFpsCap");
    __publicField(this, "isTouchMode", false);
    __publicField(this, "stableWinWidth", 0);
    __publicField(this, "stableWinHeight", 800);
    __publicField(this, "lastTickTimestamp", null);
    __publicField(this, "isTicking", false);
    __publicField(this, "isLooping", false);
    __publicField(this, "isInView", false);
    __publicField(this, "observer", null);
    __publicField(this, "cleanupListeners", []);
    __publicField(this, "scrollDirty", true);
    __publicField(this, "cachedScrollX", 0);
    __publicField(this, "cachedScrollY", 0);
    __publicField(this, "cachedInRange", true);
    // gyroscope / pointer (normalized -1 to +1)
    __publicField(this, "targetMouseX", 0);
    __publicField(this, "targetMouseY", 0);
    __publicField(this, "currentMouseX", 0);
    __publicField(this, "currentMouseY", 0);
    __publicField(this, "tiltX", 0);
    __publicField(this, "tiltY", 0);
    __publicField(this, "tiltActive", false);
    __publicField(this, "prefersReducedMotion", false);
    const {
      sectionId,
      layerId,
      type,
      parallaxType,
      scrollYRate = -100,
      scrollXRate = 0,
      mouseXRate = 20,
      mouseYRate = 15,
      waveSpeed = 0.3,
      waveFrequency = 1.05,
      wavePhase = 0,
      mobileScrollScale = 0.55,
      mobileWaveScale = 0.5,
      mobileFpsCap = 30
    } = options;
    this.section = document.getElementById(sectionId);
    this.layer = document.getElementById(layerId);
    this.scrollYRate = scrollYRate;
    this.scrollXRate = scrollXRate;
    this.mouseXRate = mouseXRate;
    this.mouseYRate = mouseYRate;
    this.waveSpeed = waveSpeed;
    this.waveFrequency = waveFrequency;
    this.wavePhase = wavePhase;
    this.mobileScrollScale = mobileScrollScale;
    this.mobileWaveScale = mobileWaveScale;
    this.mobileFpsCap = Math.max(1, mobileFpsCap);
    if (typeof window !== "undefined") {
      this.stableWinWidth = window.innerWidth || 0;
      this.stableWinHeight = window.innerHeight || 800;
    }
    const requestedType = parallaxType || type;
    if (requestedType) {
      this.parallaxType = requestedType;
    } else if (sectionId === "download" || this.section?.classList.contains("section-download")) {
      this.parallaxType = "sine-wave";
    } else {
      this.parallaxType = "pointer";
    }
    if (!this.section || !this.layer) return;
    this.isTouchMode = MotionToggleController.isTouchDevice();
    this.prefersReducedMotion = MotionToggleController.isReducedMotion();
    this.init();
  }
  isSineWave() {
    return this.parallaxType === "sine-wave" || this.parallaxType === "wave" || this.parallaxType === "passive-wave" || this.parallaxType === "passive";
  }
  usesPassiveLoop() {
    return this.isSineWave() || this.isTouchMode && (this.mouseXRate !== 0 || this.mouseYRate !== 0);
  }
  getParallaxType() {
    return this.parallaxType;
  }
  init() {
    if (!this.section) return;
    if (this.usesPassiveLoop() && this.layer) {
      this.layer.style.transition = "none";
    }
    if (typeof IntersectionObserver !== "undefined") {
      this.observer = new IntersectionObserver((entries) => {
        this.isInView = entries[0]?.isIntersecting ?? true;
        if (this.isInView) {
          this.scrollDirty = true;
          if (this.usesPassiveLoop()) {
            this.startPassiveLoop();
          } else {
            this.requestUpdate();
          }
        } else {
          if (this.usesPassiveLoop()) {
            this.stopPassiveLoop();
          }
        }
      }, { rootMargin: "120px 0px 120px 0px" });
      this.observer.observe(this.section);
    } else {
      this.isInView = true;
    }
    const onScroll = () => {
      this.scrollDirty = true;
      if (!this.usesPassiveLoop()) {
        this.requestUpdate();
      }
    };
    const onResize = () => {
      if (typeof window !== "undefined") {
        const nextW = window.innerWidth || this.stableWinWidth;
        const nextH = window.innerHeight || this.stableWinHeight;
        if (nextW !== this.stableWinWidth || Math.abs(nextH - this.stableWinHeight) > 120) {
          this.stableWinWidth = nextW;
          this.stableWinHeight = nextH;
        }
      }
      this.scrollDirty = true;
      if (!this.usesPassiveLoop()) {
        this.requestUpdate();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    this.cleanupListeners.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    });
    if (!this.isSineWave() && !this.isTouchMode) {
      const onPointerMove = (e) => {
        if (!this.isInView || this.prefersReducedMotion || !this.section) return;
        const rect = this.section.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          this.targetMouseX = (e.clientX - rect.left) / rect.width * 2 - 1;
          this.targetMouseY = (e.clientY - rect.top) / rect.height * 2 - 1;
          this.requestUpdate();
        }
      };
      const onPointerLeave = () => {
        this.targetMouseX = 0;
        this.targetMouseY = 0;
        this.requestUpdate();
      };
      this.section.addEventListener("pointermove", onPointerMove, { passive: true });
      this.section.addEventListener("pointerleave", onPointerLeave, { passive: true });
      this.cleanupListeners.push(() => {
        this.section?.removeEventListener("pointermove", onPointerMove);
        this.section?.removeEventListener("pointerleave", onPointerLeave);
      });
    }
    if (this.isTouchMode) {
      const unsubTilt = subscribeDeviceTilt((state) => {
        this.tiltX = state.x;
        this.tiltY = state.y;
        this.tiltActive = state.active;
      });
      this.cleanupListeners.push(unsubTilt);
    }
    const unlistenMotion = MotionToggleController.addMotionListener((reduced) => {
      this.prefersReducedMotion = reduced;
      if (reduced) {
        if (this.usesPassiveLoop()) {
          this.stopPassiveLoop();
        }
        if (this.layer) {
          this.layer.style.transform = "translate3d(0, 0, 0)";
        }
      } else {
        if (this.usesPassiveLoop()) {
          this.startPassiveLoop();
        } else {
          this.requestUpdate();
        }
      }
    });
    this.cleanupListeners.push(unlistenMotion);
    if (typeof window !== "undefined") {
      const onMotionChange = (e) => {
        const customEvent = e;
        if (customEvent.detail && typeof customEvent.detail.isReduced === "boolean") {
          this.prefersReducedMotion = customEvent.detail.isReduced;
          if (this.prefersReducedMotion) {
            if (this.usesPassiveLoop()) {
              this.stopPassiveLoop();
            }
            if (this.layer) this.layer.style.transform = "translate3d(0, 0, 0)";
          } else {
            if (this.usesPassiveLoop()) {
              this.startPassiveLoop();
            } else {
              this.requestUpdate();
            }
          }
        }
      };
      window.addEventListener(":motion-change", onMotionChange);
      this.cleanupListeners.push(() => {
        window.removeEventListener(":motion-change", onMotionChange);
      });
    }
    if (this.usesPassiveLoop()) {
      this.startPassiveLoop();
    } else {
      this.updateParallax();
    }
  }
  static scheduleSharedTick() {
    if (_SectionParallaxController.sharedRafId !== null || _SectionParallaxController.activeSineControllers.size === 0) {
      return;
    }
    const tick = (timestamp) => {
      _SectionParallaxController.sharedRafId = null;
      if (_SectionParallaxController.activeSineControllers.size === 0) return;
      for (const ctrl of _SectionParallaxController.activeSineControllers) {
        if (!ctrl.isLooping || !ctrl.isInView || ctrl.prefersReducedMotion) {
          ctrl.isLooping = false;
          _SectionParallaxController.activeSineControllers.delete(ctrl);
          continue;
        }
        if (ctrl.isTouchMode && timestamp !== void 0) {
          const minInterval = 1e3 / ctrl.mobileFpsCap;
          if (ctrl.lastTickTimestamp !== null && timestamp - ctrl.lastTickTimestamp < minInterval) {
            continue;
          }
          ctrl.lastTickTimestamp = timestamp;
        }
        ctrl.updateParallax(timestamp);
      }
      if (_SectionParallaxController.activeSineControllers.size > 0) {
        _SectionParallaxController.scheduleSharedTick();
      }
    };
    const raf = typeof window !== "undefined" && typeof window.requestAnimationFrame === "function" ? (cb) => window.requestAnimationFrame(cb) : (cb) => setTimeout(cb, 16);
    _SectionParallaxController.sharedRafId = raf(tick);
  }
  startPassiveLoop() {
    if (this.isLooping || !this.isInView || this.prefersReducedMotion) return;
    this.lastTickTimestamp = null;
    this.isLooping = true;
    _SectionParallaxController.activeSineControllers.add(this);
    _SectionParallaxController.scheduleSharedTick();
  }
  stopPassiveLoop() {
    this.isLooping = false;
    _SectionParallaxController.activeSineControllers.delete(this);
    if (_SectionParallaxController.activeSineControllers.size === 0 && _SectionParallaxController.sharedRafId !== null) {
      if (typeof window !== "undefined" && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(_SectionParallaxController.sharedRafId);
      } else {
        clearTimeout(_SectionParallaxController.sharedRafId);
      }
      _SectionParallaxController.sharedRafId = null;
    }
  }
  requestUpdate() {
    if (this.usesPassiveLoop()) {
      this.startPassiveLoop();
      return;
    }
    if (!this.isTicking && this.isInView) {
      this.isTicking = true;
      const raf = typeof window.requestAnimationFrame === "function" ? (cb) => window.requestAnimationFrame(cb) : (cb) => setTimeout(cb, 16);
      raf(() => {
        this.updateParallax();
        this.isTicking = false;
      });
    }
  }
  updateParallax(timestamp) {
    if (!this.section || !this.layer) return;
    if (this.prefersReducedMotion) {
      this.layer.style.transform = "translate3d(0, 0, 0)";
      return;
    }
    if (this.scrollDirty) {
      const rect = this.section.getBoundingClientRect();
      const winHeight = this.isTouchMode ? this.stableWinHeight : window.innerHeight || 800;
      this.cachedInRange = !(rect.bottom < -60 || rect.top > winHeight + 60);
      if (this.cachedInRange) {
        const totalRange = winHeight + rect.height;
        const progress = (winHeight - rect.top) / totalRange;
        const centeredProgress = Math.max(0, Math.min(1, progress)) - 0.5;
        this.cachedScrollY = centeredProgress * this.scrollYRate;
        this.cachedScrollX = centeredProgress * this.scrollXRate;
      }
      this.scrollDirty = false;
    }
    if (!this.cachedInRange) return;
    const effectiveScrollScale = this.isTouchMode ? this.mobileScrollScale : 1;
    const scrollY = this.cachedScrollY * effectiveScrollScale;
    const scrollX = this.cachedScrollX * effectiveScrollScale;
    let dynamicX = 0;
    let dynamicY = 0;
    if (this.isSineWave()) {
      const now = timestamp ?? (typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now());
      const angle = now * 1e-3 * this.waveFrequency * this.waveSpeed + this.wavePhase;
      const waveX = Math.sin(angle);
      const waveY = Math.cos(angle * 0.85);
      const waveAmp = this.isTouchMode ? this.mobileWaveScale : 1;
      dynamicX = waveX * this.mouseXRate * waveAmp + (this.isTouchMode && this.tiltActive ? this.tiltX * this.mouseXRate * 0.35 : 0);
      dynamicY = waveY * this.mouseYRate * waveAmp + (this.isTouchMode && this.tiltActive ? this.tiltY * this.mouseYRate * 0.35 : 0);
    } else if (this.isTouchMode) {
      if (this.tiltActive) {
        dynamicX = this.tiltX * this.mouseXRate * 0.85;
        dynamicY = this.tiltY * this.mouseYRate * 0.85;
      } else {
        const now = timestamp ?? (typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now());
        const angle = now * 1e-3 * this.waveFrequency * this.waveSpeed + this.wavePhase;
        dynamicX = Math.sin(angle) * this.mouseXRate * this.mobileWaveScale;
        dynamicY = Math.cos(angle * 0.85) * this.mouseYRate * this.mobileWaveScale;
      }
    } else {
      this.currentMouseX += (this.targetMouseX - this.currentMouseX) * 0.12;
      this.currentMouseY += (this.targetMouseY - this.currentMouseY) * 0.12;
      if (Math.abs(this.targetMouseX - this.currentMouseX) > 2e-3 || Math.abs(this.targetMouseY - this.currentMouseY) > 2e-3) {
        this.requestUpdate();
      }
      dynamicX = this.currentMouseX * this.mouseXRate;
      dynamicY = this.currentMouseY * this.mouseYRate;
    }
    const totalX = scrollX + dynamicX;
    const totalY = scrollY + dynamicY;
    this.layer.style.transform = `translate3d(${totalX.toFixed(3)}px, ${totalY.toFixed(3)}px, 0)`;
  }
  destroy() {
    this.stopPassiveLoop();
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    this.cleanupListeners.forEach((cleanup) => cleanup());
    this.cleanupListeners = [];
  }
};
__publicField(_SectionParallaxController, "activeSineControllers", /* @__PURE__ */ new Set());
__publicField(_SectionParallaxController, "sharedRafId", null);
var SectionParallaxController = _SectionParallaxController;
var MissionParallaxController = SectionParallaxController;
export {
  MissionParallaxController,
  SectionParallaxController,
  disableDeviceTilt,
  enableDeviceTilt,
  isDeviceTiltEnabled,
  isDeviceTiltSupported,
  subscribeDeviceTilt
};
