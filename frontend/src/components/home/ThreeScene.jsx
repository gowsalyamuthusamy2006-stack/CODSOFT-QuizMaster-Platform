import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const ThreeScene = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cubeRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;
    containerRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404060);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x0ea5e9, 3);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const directionalLight2 = new THREE.DirectionalLight(0x7dd3fc, 2);
    directionalLight2.position.set(-5, -5, 5);
    scene.add(directionalLight2);

    const pointLight = new THREE.PointLight(0x38bdf8, 1, 10);
    pointLight.position.set(0, 2, 3);
    scene.add(pointLight);

    // Create main cube with gradient
    const geometry = new THREE.BoxGeometry(1.8, 1.8, 1.8);
    
    // Create custom material with gradient
    const materials = [
      new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        metalness: 0.3,
        roughness: 0.4,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.95
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x3b82f6,
        metalness: 0.3,
        roughness: 0.4,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.95
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x7dd3fc,
        metalness: 0.3,
        roughness: 0.4,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.95
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        metalness: 0.3,
        roughness: 0.4,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.95
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        metalness: 0.3,
        roughness: 0.4,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.95
      }),
      new THREE.MeshPhysicalMaterial({
        color: 0x7dd3fc,
        metalness: 0.3,
        roughness: 0.4,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.95
      })
    ];

    const cube = new THREE.Mesh(geometry, materials);
    cube.position.set(0, 0, 0);
    scene.add(cube);
    cubeRef.current = cube;

    // Floating particles
    const particleCount = 200;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      
      const color = new THREE.Color().setHSL(0.58 + Math.random() * 0.1, 0.8, 0.5);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
      
      sizes[i] = Math.random() * 0.05 + 0.02;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Mouse tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event) => {
      const rect = containerRef.current.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      
      mouseX = (x - 0.5) * 2;
      mouseY = (y - 0.5) * 2;
      
      targetRotationX = mouseY * 0.5;
      targetRotationY = mouseX * 0.5;
    };

    containerRef.current.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    let time = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      
      time += 0.01;
      
      // Smooth rotation
      if (cubeRef.current) {
        cubeRef.current.rotation.x += (targetRotationX - cubeRef.current.rotation.x) * 0.05;
        cubeRef.current.rotation.y += (targetRotationY - cubeRef.current.rotation.y) * 0.05;
        
        // Float animation
        cubeRef.current.position.y = Math.sin(time * 0.5) * 0.3;
        cubeRef.current.rotation.z = Math.sin(time * 0.3) * 0.1;
      }

      // Rotate particles
      particles.rotation.x += 0.0005;
      particles.rotation.y += 0.001;
      particles.rotation.z += 0.0003;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener('mousemove', handleMouseMove);
        containerRef.current.removeChild(renderer.domElement);
      }
      window.removeEventListener('resize', handleResize);
      
      geometry.dispose();
      materials.forEach(material => material.dispose());
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Interactive 3D{' '}
                <span className="gradient-text">Quiz Experience</span>
              </h2>
              <p className="text-gray-400 text-lg mb-6">
                Engage with our interactive 3D quiz cube. Move your mouse to rotate and explore the future of quiz creation.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span>Interactive</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                  <span>3D Experience</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                  <span>Real-time</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Content - 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-3xl" />
            <div 
              ref={containerRef} 
              className="relative w-full aspect-square rounded-2xl overflow-hidden glass border border-white/10"
              style={{ minHeight: '400px' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Add motion import at top
import { motion } from 'framer-motion';

export default ThreeScene;