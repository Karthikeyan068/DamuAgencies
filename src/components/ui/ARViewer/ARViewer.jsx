'use client';
import { useRef, useEffect, useState, useCallback } from 'react';
import styles from './ARViewer.module.css';

export default function ARViewer({ modelUrl, productName, onClose }) {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const rendererRef = useRef(null);
    const sceneRef = useRef(null);
    const cameraRef = useRef(null);
    const controlsRef = useRef(null);
    const modelRef = useRef(null);
    const animFrameRef = useRef(null);
    const streamRef = useRef(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const cleanup = useCallback(() => {
        if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
        if (rendererRef.current) {
            rendererRef.current.dispose();
        }
        if (controlsRef.current) {
            controlsRef.current.dispose();
        }
    }, []);

    useEffect(() => {
        let cancelled = false;

        async function init() {
            try {
                // 1. Access camera
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } }
                });
                if (cancelled) { stream.getTracks().forEach(t => t.stop()); return; }

                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.play();
                }

                // 2. Dynamic import Three.js (avoid SSR issues)
                const THREE = await import('three');
                const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
                const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');

                if (cancelled) return;

                // 3. Setup Three.js scene
                const scene = new THREE.Scene();
                sceneRef.current = scene;

                const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.01, 1000);
                camera.position.set(0, 0.5, 2);
                cameraRef.current = camera;

                const renderer = new THREE.WebGLRenderer({
                    canvas: canvasRef.current,
                    alpha: true,
                    antialias: true,
                });
                renderer.setSize(window.innerWidth, window.innerHeight);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
                renderer.outputColorSpace = THREE.SRGBColorSpace;
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.2;
                rendererRef.current = renderer;

                // 4. Lighting — realistic industrial
                const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
                scene.add(ambientLight);

                const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
                dirLight1.position.set(5, 8, 5);
                dirLight1.castShadow = true;
                scene.add(dirLight1);

                const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.4);
                dirLight2.position.set(-3, 4, -3);
                scene.add(dirLight2);

                // Subtle red accent light from below
                const pointLight = new THREE.PointLight(0xe11d48, 0.3, 10);
                pointLight.position.set(0, -1, 0);
                scene.add(pointLight);

                // 5. Controls
                const controls = new OrbitControls(camera, renderer.domElement);
                controls.enableDamping = true;
                controls.dampingFactor = 0.08;
                controls.enablePan = true;
                controls.enableZoom = true;
                controls.minDistance = 0.5;
                controls.maxDistance = 10;
                controls.target.set(0, 0.3, 0);
                controlsRef.current = controls;

                // 6. Load .glb model
                const loader = new GLTFLoader();
                loader.load(
                    modelUrl,
                    (gltf) => {
                        if (cancelled) return;
                        const model = gltf.scene;

                        // Auto-center and scale the model
                        const box = new THREE.Box3().setFromObject(model);
                        const center = box.getCenter(new THREE.Vector3());
                        const size = box.getSize(new THREE.Vector3());
                        const maxDim = Math.max(size.x, size.y, size.z);
                        const scale = 1.5 / maxDim;
                        model.scale.setScalar(scale);
                        model.position.sub(center.multiplyScalar(scale));
                        model.position.y += 0.1;

                        scene.add(model);
                        modelRef.current = model;
                        setLoading(false);
                    },
                    undefined,
                    (err) => {
                        if (cancelled) return;
                        console.error('GLB load error:', err);
                        setError('Failed to load 3D model.');
                        setLoading(false);
                    }
                );

                // 7. Animation loop
                function animate() {
                    animFrameRef.current = requestAnimationFrame(animate);
                    controls.update();
                    renderer.render(scene, camera);
                }
                animate();

                // 8. Resize handler
                function onResize() {
                    camera.aspect = window.innerWidth / window.innerHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(window.innerWidth, window.innerHeight);
                }
                window.addEventListener('resize', onResize);

                return () => {
                    window.removeEventListener('resize', onResize);
                };
            } catch (err) {
                if (cancelled) return;
                console.error('AR init error:', err);
                if (err.name === 'NotAllowedError') {
                    setError('Camera access was denied. Please allow camera permissions and try again.');
                } else if (err.name === 'NotFoundError') {
                    setError('No camera found. Please connect a camera and try again.');
                } else {
                    setError('Failed to initialize AR preview. ' + err.message);
                }
                setLoading(false);
            }
        }

        init();

        return () => {
            cancelled = true;
            cleanup();
        };
    }, [modelUrl, cleanup]);

    return (
        <div className={styles.overlay}>
            {/* Camera feed background */}
            <video
                ref={videoRef}
                className={styles.cameraFeed}
                autoPlay
                playsInline
                muted
            />

            {/* 3D canvas overlay */}
            <canvas ref={canvasRef} className={styles.canvas} />

            {/* Warning banner */}
            <div className={styles.warningBanner}>
                <span className={styles.warningIcon}>⚠️</span>
                <span>This 3D preview is for visualization purposes only. The model may not accurately represent the actual product dimensions or appearance.</span>
            </div>

            {/* Top bar */}
            <div className={styles.topBar}>
                <div className={styles.arBadge}>
                    <span className={styles.arDot} />
                    <span className={styles.arLabel}>AR PREVIEW</span>
                </div>
                <span className={styles.productLabel}>{productName}</span>
                <button className={styles.closeBtn} onClick={() => { cleanup(); onClose(); }} aria-label="Close AR">
                    ✕
                </button>
            </div>

            {/* Controls hint */}
            <div className={styles.controlsHint}>
                <span>🖱️ Drag to rotate</span>
                <span>📏 Scroll to zoom</span>
                <span>🤚 Right-drag to pan</span>
            </div>

            {/* Loading */}
            {loading && !error && (
                <div className={styles.loadingOverlay}>
                    <div className={styles.spinner} />
                    <p className={styles.loadingText}>Initializing AR Preview...</p>
                    <p className={styles.loadingSubtext}>Loading 3D model & camera</p>
                </div>
            )}

            {/* Error */}
            {error && (
                <div className={styles.loadingOverlay}>
                    <p className={styles.errorText}>❌ {error}</p>
                    <button className={styles.retryBtn} onClick={() => { cleanup(); onClose(); }}>
                        CLOSE
                    </button>
                </div>
            )}
        </div>
    );
}
