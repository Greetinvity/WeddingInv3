/* ==========================================================================
   ISLAMIC-3D.JS - 3D ANIMATED ISLAMIC COUPLE IN A ROMANTIC COURTYARD GARDEN
   Powered by Three.js r128
   Features:
   - Stylized Modest Islamic Bride (Hijab, Flowing Veil, Gamis Syar'i & Bouquet)
     & Groom (Peci Emerald, Ivory Koko/Beskap Gold Trim) with gentle breathing,
     head turns, veil sway, and warm romantic posture
   - Romantic Courtyard Garden: Sky dome gradient (golden dusk), lawn, curved
     travertine pathway, shimmering reflecting pool with floating petals,
     Islamic pointed floral archway wrapped in roses & jasmine vines,
     swaying cypress & flowering bushes, glowing brass lanterns
   - Floating Jasmine & Blush Petals + Golden Fireflies / Sunlit Dust
   - Smooth Scrollytelling Camera Orbit + Drag 360°
   ========================================================================== */

class IslamicGarden3D {
    constructor() {
        this.canvas = document.getElementById('islamic-3d-canvas');
        if (!this.canvas || typeof THREE === 'undefined') return;

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.clock = new THREE.Clock();

        // Animated references
        this.worldGroup = null;
        this.coupleGroup = null;
        this.groomBody = null;
        this.groomHead = null;
        this.groomRightArm = null;
        this.brideBody = null;
        this.brideHead = null;
        this.brideVeil = null;
        this.brideBouquet = null;
        this.waterMesh = null;
        this.hangingLanterns = [];
        this.pathLanternLights = [];
        this.swayingTrees = [];
        this.petals = [];
        this.fireflies = null;

        // Interaction & camera state
        this.isOpened = false;
        this.openBlend = 0;
        this.scrollProgress = 0;
        this.targetScrollProgress = 0;
        this.pointerX = 0;
        this.pointerY = 0;
        this.smoothPointerX = 0;
        this.smoothPointerY = 0;
        this.isDragging = false;
        this.dragStartX = 0;
        this.dragRotY = 0;
        this.targetDragRotY = 0;

        this.init();
    }

    init() {
        // 1. Scene & Romantic Golden-Sage Mist
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0xede5d7, 0.026);

        // 2. Camera
        const w = window.innerWidth;
        const h = window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 140);
        this.camera.position.set(0, 2.35, 11.8);

        // 3. Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(w, h);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.08;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // 4. World Group (rotates gently with drag)
        this.worldGroup = new THREE.Group();
        this.scene.add(this.worldGroup);

        // 5. Build Environment & Characters
        this.buildSkyDome();
        this.setupLights();
        this.buildGardenGroundAndPath();
        this.buildReflectingPool();
        this.buildFloralIslamicArch();
        this.buildTreesAndBushes();
        this.buildPathwayLanterns();
        this.buildIslamicCouple();
        this.buildDriftingPetals();
        this.buildGoldenFireflies();

        // 6. Bind events & start loop
        this.bindEvents();
        this.animate();
    }

    buildSkyDome() {
        // Soft romantic sunlit golden-cream to sage-sky gradient
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createLinearGradient(0, 0, 0, 512);
        grad.addColorStop(0.0, '#9db1ab');  // calm misty sage blue zenith
        grad.addColorStop(0.32, '#cfd8cf'); // soft morning mist
        grad.addColorStop(0.54, '#f3e7d5'); // warm ivory cream
        grad.addColorStop(0.68, '#edd5bc'); // gentle peach-champagne glow
        grad.addColorStop(1.0, '#e3d5c2');  // soft warm horizon

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 32, 512);

        const tex = new THREE.CanvasTexture(canvas);
        const skyGeo = new THREE.SphereGeometry(65, 32, 24);
        const skyMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false });
        const sky = new THREE.Mesh(skyGeo, skyMat);
        this.scene.add(sky);

        // Soft glowing sun / crescent moon orb high behind arch
        const sunDisc = new THREE.Mesh(
            new THREE.CircleGeometry(3.8, 40),
            new THREE.MeshBasicMaterial({ color: 0xfff5e2, transparent: true, opacity: 0.72, fog: false })
        );
        sunDisc.position.set(0, 12.5, -36);
        this.scene.add(sunDisc);
    }

    setupLights() {
        // Soft warm daylight hemisphere
        const hemi = new THREE.HemisphereLight(0xfffaf0, 0x6f7f64, 1.0);
        this.scene.add(hemi);

        // Golden hour directional sun casting gentle soft shadows
        const sun = new THREE.DirectionalLight(0xffebd0, 1.25);
        sun.position.set(7, 12, 9);
        sun.castShadow = true;
        sun.shadow.mapSize.width = 1024;
        sun.shadow.mapSize.height = 1024;
        sun.shadow.camera.near = 2;
        sun.shadow.camera.far = 36;
        sun.shadow.camera.left = -10;
        sun.shadow.camera.right = 10;
        sun.shadow.camera.top = 10;
        sun.shadow.camera.bottom = -10;
        sun.shadow.bias = -0.0005;
        this.scene.add(sun);

        // Soft cool sage fill rim from behind
        const rim = new THREE.DirectionalLight(0xd2e0d6, 0.55);
        rim.position.set(-7, 6, -8);
        this.scene.add(rim);

        // Warm romantic backlight right behind couple & arch
        const halo = new THREE.PointLight(0xffdfa8, 1.15, 14);
        halo.position.set(0, 3.2, -1.6);
        this.worldGroup.add(halo);
    }

    buildGardenGroundAndPath() {
        // Lush soft sage courtyard lawn
        const grassGeo = new THREE.CircleGeometry(46, 64);
        const grassMat = new THREE.MeshStandardMaterial({
            color: 0x7d926f,
            roughness: 0.96,
            metalness: 0.0
        });
        const grass = new THREE.Mesh(grassGeo, grassMat);
        grass.rotation.x = -Math.PI / 2;
        grass.receiveShadow = true;
        this.worldGroup.add(grass);

        // Slightly raised travertine circular terrace where couple stands
        const terraceMat = new THREE.MeshStandardMaterial({
            color: 0xece3d4,
            roughness: 0.85,
            metalness: 0.02
        });
        const terrace = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.45, 0.16, 48), terraceMat);
        terrace.position.set(0, 0.08, -0.2);
        terrace.receiveShadow = true;
        this.worldGroup.add(terrace);

        // Inner gold stone border inlay ring
        const inlayMat = new THREE.MeshStandardMaterial({
            color: 0xc8aa73,
            roughness: 0.4,
            metalness: 0.65
        });
        const inlay = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.025, 12, 64), inlayMat);
        inlay.rotation.x = Math.PI / 2;
        inlay.position.set(0, 0.165, -0.2);
        this.worldGroup.add(inlay);

        // Stepping stone pathway leading forward to camera
        const stoneGeo = new THREE.BoxGeometry(1.7, 0.08, 0.95);
        for (let i = 0; i < 9; i++) {
            const z = 3.2 + i * 1.25;
            const stone = new THREE.Mesh(stoneGeo, terraceMat);
            stone.position.set(Math.sin(i * 0.45) * 0.22, 0.04, z);
            stone.rotation.y = Math.sin(i * 0.7) * 0.05;
            stone.receiveShadow = true;
            this.worldGroup.add(stone);
        }

        // Tiny scattered garden pebbles & low white flowers beside the path
        const flowerColors = [0xfffdf8, 0xf6ddd6, 0xede6d5, 0xf0d2cb];
        const petalGeo = new THREE.SphereGeometry(0.085, 8, 8);
        for (let i = 0; i < 65; i++) {
            const side = i % 2 === 0 ? -1 : 1;
            const x = side * (1.25 + Math.random() * 6.5);
            const z = (Math.random() - 0.35) * 14;
            const fMat = new THREE.MeshStandardMaterial({
                color: flowerColors[i % flowerColors.length],
                roughness: 0.7
            });
            const bud = new THREE.Mesh(petalGeo, fMat);
            bud.position.set(x, 0.07 + Math.random() * 0.12, z);
            bud.scale.set(1 + Math.random() * 0.6, 0.6, 1 + Math.random() * 0.6);
            this.worldGroup.add(bud);
        }
    }

    buildReflectingPool() {
        // Serene shallow Islamic courtyard reflecting pools flanking the pathway
        const rimMat = new THREE.MeshStandardMaterial({ color: 0xe6dccb, roughness: 0.8 });
        const waterMat = new THREE.MeshPhysicalMaterial({
            color: 0x8ea9a4,
            roughness: 0.12,
            metalness: 0.18,
            clearcoat: 1.0,
            clearcoatRoughness: 0.08,
            transparent: true,
            opacity: 0.88
        });

        [-2.75, 2.75].forEach((px) => {
            const border = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.18, 5.2), rimMat);
            border.position.set(px, 0.09, 4.9);
            border.receiveShadow = true;
            this.worldGroup.add(border);

            const water = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 4.86), waterMat);
            water.rotation.x = -Math.PI / 2;
            water.position.set(px, 0.19, 4.9);
            this.worldGroup.add(water);
            this.waterMesh = water;

            // Floating water blossom candles
            for (let k = 0; k < 3; k++) {
                const lotus = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.11, 0.08, 0.04, 10),
                    new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.6 })
                );
                lotus.position.set(px + (Math.random() - 0.5) * 0.7, 0.21, 3.2 + k * 1.45);
                this.worldGroup.add(lotus);

                const wick = new THREE.Mesh(
                    new THREE.SphereGeometry(0.038, 8, 8),
                    new THREE.MeshBasicMaterial({ color: 0xffd584 })
                );
                wick.position.set(lotus.position.x, 0.25, lotus.position.z);
                this.worldGroup.add(wick);
            }
        });
    }

    createPointedArchGeometry(halfW, baseY, springY, apexY, thickness, depth) {
        const shape = new THREE.Shape();
        shape.moveTo(-halfW, baseY);
        shape.lineTo(-halfW, springY);
        shape.bezierCurveTo(-halfW, springY + (apexY - springY) * 0.58, -halfW * 0.36, apexY - 0.12, 0, apexY);
        shape.bezierCurveTo(halfW * 0.36, apexY - 0.12, halfW, springY + (apexY - springY) * 0.58, halfW, springY);
        shape.lineTo(halfW, baseY);

        const ih = halfW - thickness;
        const ia = apexY - thickness * 1.1;
        shape.lineTo(ih, baseY);
        shape.lineTo(ih, springY);
        shape.bezierCurveTo(ih, springY + (ia - springY) * 0.55, ih * 0.36, ia - 0.12, 0, ia);
        shape.bezierCurveTo(-ih * 0.36, ia - 0.12, -ih, springY + (ia - springY) * 0.55, -ih, springY);
        shape.lineTo(-ih, baseY);
        shape.closePath();

        return new THREE.ExtrudeGeometry(shape, {
            depth,
            bevelEnabled: true,
            bevelThickness: 0.04,
            bevelSize: 0.03,
            bevelSegments: 4,
            curveSegments: 36
        });
    }

    buildFloralIslamicArch() {
        const archGroup = new THREE.Group();
        archGroup.position.set(0, 0.16, -1.05);

        const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf1ebe0, roughness: 0.86, metalness: 0.02 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xc9a86c, roughness: 0.25, metalness: 0.9 });

        // Primary Pointed Arch
        const arch = new THREE.Mesh(
            this.createPointedArchGeometry(2.55, 0, 2.5, 4.95, 0.32, 0.36),
            stoneMat
        );
        arch.position.z = -0.18;
        arch.castShadow = true;
        arch.receiveShadow = true;
        archGroup.add(arch);

        // Inner thin antique gold pointed arch trim
        const trim = new THREE.Mesh(
            this.createPointedArchGeometry(2.26, 0, 2.48, 4.58, 0.05, 0.08),
            goldMat
        );
        trim.position.z = 0.18;
        archGroup.add(trim);

        // Rear subtle matching courtyard colonnade arch
        const backArch = new THREE.Mesh(
            this.createPointedArchGeometry(3.6, 0, 3.0, 5.85, 0.42, 0.26),
            new THREE.MeshStandardMaterial({ color: 0xdfe3da, roughness: 0.92 })
        );
        backArch.position.z = -2.35;
        archGroup.add(backArch);

        // Delicate Crescent & Star finial on apex of main arch
        const finialStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.52, 8), goldMat);
        finialStem.position.set(0, 5.2, 0);
        archGroup.add(finialStem);

        const crescentShape = new THREE.Shape();
        crescentShape.absarc(0, 0, 0.22, 0.3 * Math.PI, 1.7 * Math.PI, false);
        crescentShape.absarc(0.08, 0, 0.17, 1.56 * Math.PI, 0.44 * Math.PI, true);
        crescentShape.closePath();
        const crescentGeo = new THREE.ExtrudeGeometry(crescentShape, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01 });
        crescentGeo.center();
        const crescent = new THREE.Mesh(crescentGeo, goldMat);
        crescent.position.set(0, 5.56, 0);
        crescent.rotation.z = -0.35;
        archGroup.add(crescent);

        // Lush Floral Garlands draped along both sides of the Islamic arch
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x5c7356, roughness: 0.85 });
        const roseMats = [
            new THREE.MeshStandardMaterial({ color: 0xfdfaf4, roughness: 0.65 }), // ivory jasmine
            new THREE.MeshStandardMaterial({ color: 0xf2d7d2, roughness: 0.68 }), // soft dusty blush
            new THREE.MeshStandardMaterial({ color: 0xe6d4be, roughness: 0.68 })  // warm champagne rose
        ];

        const archPoints = [];
        for (let i = 0; i <= 18; i++) {
            const t = i / 18; // left base -> apex -> right base
            if (t <= 0.5) {
                const u = t * 2;
                const x = -2.42 * Math.cos(u * Math.PI * 0.5);
                const y = 1.65 + 3.15 * Math.sin(u * Math.PI * 0.5);
                archPoints.push({ x, y });
            } else {
                const u = (1 - t) * 2;
                const x = 2.42 * Math.cos(u * Math.PI * 0.5);
                const y = 1.65 + 3.15 * Math.sin(u * Math.PI * 0.5);
                archPoints.push({ x, y });
            }
        }

        archPoints.forEach((pt, idx) => {
            // Skip a little near very bottom for clean stone pillar look
            for (let k = 0; k < 3; k++) {
                const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.18 + Math.random() * 0.11, 10, 10), leafMat);
                leaf.position.set(
                    pt.x + (Math.random() - 0.5) * 0.32,
                    pt.y + (Math.random() - 0.5) * 0.25,
                    0.18 + (Math.random() - 0.5) * 0.2
                );
                leaf.scale.set(1.2, 0.85, 0.9);
                archGroup.add(leaf);
            }
            for (let f = 0; f < 2; f++) {
                const blossom = new THREE.Mesh(
                    new THREE.DodecahedronGeometry(0.1 + Math.random() * 0.06, 0),
                    roseMats[(idx + f) % roseMats.length]
                );
                blossom.position.set(
                    pt.x + (Math.random() - 0.5) * 0.28,
                    pt.y + (Math.random() - 0.5) * 0.22,
                    0.32 + Math.random() * 0.12
                );
                archGroup.add(blossom);
            }
        });

        // Two delicate hanging brass fanous lanterns inside the arch
        this.hangingLanterns.push(this.createHangingLantern(-1.42, 3.65, 0.22, archGroup, 1.0));
        this.hangingLanterns.push(this.createHangingLantern(1.42, 3.65, 0.22, archGroup, 1.0));

        this.worldGroup.add(archGroup);
    }

    createHangingLantern(x, y, z, parent, chainLen = 0.9) {
        const pivot = new THREE.Group();
        pivot.position.set(x, y, z);

        const brassMat = new THREE.MeshStandardMaterial({ color: 0xc5a263, roughness: 0.28, metalness: 0.9 });
        const glassMat = new THREE.MeshStandardMaterial({
            color: 0xfff0cc,
            emissive: 0xffc96d,
            emissiveIntensity: 0.9,
            transparent: true,
            opacity: 0.9
        });

        const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, chainLen, 6), brassMat);
        chain.position.y = -chainLen / 2;
        pivot.add(chain);

        const body = new THREE.Group();
        body.position.y = -chainLen;

        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.22, 6), brassMat);
        cap.position.y = 0.16;
        body.add(cap);

        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.28, 6), glassMat);
        core.position.y = -0.08;
        body.add(core);

        const base = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.14, 6), brassMat);
        base.rotation.x = Math.PI;
        base.position.y = -0.28;
        body.add(base);

        const lgt = new THREE.PointLight(0xffcb78, 0.65, 5.5);
        lgt.position.y = -0.08;
        body.add(lgt);
        this.pathLanternLights.push(lgt);

        pivot.add(body);
        parent.add(pivot);
        return pivot;
    }

    buildTreesAndBushes() {
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6f5a49, roughness: 0.95 });
        const foliageMat1 = new THREE.MeshStandardMaterial({ color: 0x566c51, roughness: 0.88 });
        const foliageMat2 = new THREE.MeshStandardMaterial({ color: 0x6f8567, roughness: 0.9 });
        const roseMat = new THREE.MeshStandardMaterial({ color: 0xf6e6e0, roughness: 0.68 });

        // Stylized Mediterranean / Islamic Courtyard Cypress Trees
        const cypressCoords = [
            [-5.2, -3.5, 1.15], [-6.8, -0.5, 1.0], [-4.5, -6.2, 1.25],
            [5.2, -3.5, 1.1], [6.8, -0.8, 0.95], [4.6, -6.0, 1.3],
            [-7.6, 4.2, 0.9], [7.6, 4.2, 0.92]
        ];

        cypressCoords.forEach(([x, z, s]) => {
            const tree = new THREE.Group();
            tree.position.set(x, 0, z);
            tree.scale.setScalar(s);

            const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.2, 8), trunkMat);
            trunk.position.y = 0.6;
            trunk.castShadow = true;
            tree.add(trunk);

            const crown1 = new THREE.Mesh(new THREE.ConeGeometry(0.75, 3.6, 10), foliageMat1);
            crown1.position.y = 2.6;
            crown1.castShadow = true;
            tree.add(crown1);

            const crown2 = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.8, 10), foliageMat2);
            crown2.position.y = 3.7;
            tree.add(crown2);

            this.worldGroup.add(tree);
            this.swayingTrees.push({ mesh: tree, phase: Math.random() * Math.PI * 2, amp: 0.018 + Math.random() * 0.015 });
        });

        // Soft flowering garden bushes framing the arch & pools
        const bushCoords = [
            [-3.5, -0.9, 1.0], [3.5, -0.9, 1.0],
            [-4.1, 1.4, 0.85], [4.1, 1.4, 0.85],
            [-2.4, -2.5, 1.1], [2.4, -2.5, 1.1],
            [-4.4, 6.2, 0.95], [4.4, 6.2, 0.95]
        ];

        bushCoords.forEach(([x, z, s]) => {
            const bush = new THREE.Group();
            bush.position.set(x, 0, z);
            bush.scale.setScalar(s);

            for (let i = 0; i < 4; i++) {
                const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + Math.random() * 0.28, 1), i % 2 === 0 ? foliageMat1 : foliageMat2);
                puff.position.set((Math.random() - 0.5) * 0.7, 0.4 + Math.random() * 0.35, (Math.random() - 0.5) * 0.5);
                puff.castShadow = true;
                bush.add(puff);
            }

            // Tiny white-blush roses on bushes
            for (let r = 0; r < 6; r++) {
                const fl = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), roseMat);
                fl.position.set((Math.random() - 0.5) * 1.1, 0.55 + Math.random() * 0.5, 0.35 + (Math.random() - 0.5) * 0.5);
                bush.add(fl);
            }

            this.worldGroup.add(bush);
        });
    }

    buildPathwayLanterns() {
        const postMat = new THREE.MeshStandardMaterial({ color: 0x3b3d38, roughness: 0.45, metalness: 0.75 });
        const glowMat = new THREE.MeshStandardMaterial({ color: 0xfff0cc, emissive: 0xffc768, emissiveIntensity: 0.95 });

        [-1.32, 1.32].forEach(lx => {
            [3.2, 6.2].forEach(lz => {
                const lamp = new THREE.Group();
                lamp.position.set(lx, 0, lz);

                const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 1.05, 8), postMat);
                pole.position.y = 0.525;
                lamp.add(pole);

                const head = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.22, 6), glowMat);
                head.position.y = 1.14;
                lamp.add(head);

                const cap = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.14, 6), postMat);
                cap.position.y = 1.3;
                lamp.add(cap);

                const pl = new THREE.PointLight(0xffcf7e, 0.42, 4.2);
                pl.position.y = 1.15;
                lamp.add(pl);
                this.pathLanternLights.push(pl);

                this.worldGroup.add(lamp);
            });
        });
    }

    // =========================================================================
    // 3D ANIMATED MODEST ISLAMIC BRIDE & GROOM COUPLE
    // =========================================================================
    buildIslamicCouple() {
        this.coupleGroup = new THREE.Group();
        this.coupleGroup.position.set(0, 0.16, -0.15);

        const skinMat = new THREE.MeshStandardMaterial({ color: 0xecc4a8, roughness: 0.65 });
        const eyeMat = new THREE.MeshStandardMaterial({ color: 0x2d241f, roughness: 0.4 });
        const blushMat = new THREE.MeshStandardMaterial({ color: 0xe8a598, roughness: 0.8, transparent: true, opacity: 0.5 });

        // -------- GROOM (MEMPELAI PRIA) --------
        this.groomBody = new THREE.Group();
        this.groomBody.position.set(-0.62, 0, 0);
        this.groomBody.rotation.y = 0.22; // turned warmly toward bride

        const kokoMat = new THREE.MeshStandardMaterial({ color: 0xf7f2e7, roughness: 0.72 });
        const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xc8a66c, roughness: 0.3, metalness: 0.85 });
        const pantsMat = new THREE.MeshStandardMaterial({ color: 0x353a36, roughness: 0.82 });
        const peciMat = new THREE.MeshStandardMaterial({ color: 0x203c32, roughness: 0.7 });

        // Shoes
        const shoeGeo = new THREE.BoxGeometry(0.18, 0.1, 0.32);
        const lShoe = new THREE.Mesh(shoeGeo, pantsMat); lShoe.position.set(-0.14, 0.05, 0.05); this.groomBody.add(lShoe);
        const rShoe = new THREE.Mesh(shoeGeo, pantsMat); rShoe.position.set(0.14, 0.05, 0.05); this.groomBody.add(rShoe);

        // Legs / trousers
        const legGeo = new THREE.CylinderGeometry(0.105, 0.088, 0.82, 14);
        const lLeg = new THREE.Mesh(legGeo, pantsMat); lLeg.position.set(-0.13, 0.48, 0); lLeg.castShadow = true; this.groomBody.add(lLeg);
        const rLeg = new THREE.Mesh(legGeo, pantsMat); rLeg.position.set(0.13, 0.48, 0); rLeg.castShadow = true; this.groomBody.add(rLeg);

        // Modest long Baju Koko / Beskap tunic
        const tunicPts = [
            new THREE.Vector2(0.0, 0.72),
            new THREE.Vector2(0.32, 0.72),
            new THREE.Vector2(0.27, 1.15),
            new THREE.Vector2(0.30, 1.56),
            new THREE.Vector2(0.20, 1.66),
            new THREE.Vector2(0.0, 1.66)
        ];
        const tunicGeo = new THREE.LatheGeometry(tunicPts, 24);
        const tunic = new THREE.Mesh(tunicGeo, kokoMat);
        tunic.castShadow = true;
        this.groomBody.add(tunic);

        // Subtle gold collar & chest placket embroidery
        const placket = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.48, 0.04), goldTrimMat);
        placket.position.set(0, 1.38, 0.27);
        this.groomBody.add(placket);

        const collar = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 10, 24), goldTrimMat);
        collar.rotation.x = Math.PI / 2;
        collar.position.y = 1.65;
        this.groomBody.add(collar);

        // Left & Right Arms
        const armGeo = new THREE.CylinderGeometry(0.072, 0.062, 0.62, 12);
        const gLeftArm = new THREE.Mesh(armGeo, kokoMat);
        gLeftArm.position.set(-0.34, 1.28, 0);
        gLeftArm.rotation.z = 0.14;
        this.groomBody.add(gLeftArm);

        const gLeftHand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), skinMat);
        gLeftHand.position.set(-0.39, 0.96, 0);
        this.groomBody.add(gLeftHand);

        this.groomRightArm = new THREE.Group();
        this.groomRightArm.position.set(0.3, 1.52, 0);
        const gRightArmMesh = new THREE.Mesh(armGeo, kokoMat);
        gRightArmMesh.position.set(0.08, -0.28, 0.06);
        gRightArmMesh.rotation.z = -0.24;
        gRightArmMesh.rotation.x = -0.2;
        this.groomRightArm.add(gRightArmMesh);

        const gRightHand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), skinMat);
        gRightHand.position.set(0.16, -0.56, 0.14);
        this.groomRightArm.add(gRightHand);
        this.groomBody.add(this.groomRightArm);

        // Groom Head & Emerald Peci
        this.groomHead = new THREE.Group();
        this.groomHead.position.set(0, 1.92, 0);

        const gNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.095, 0.18, 12), skinMat);
        gNeck.position.y = -0.2;
        this.groomHead.add(gNeck);

        const gFace = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), skinMat);
        gFace.castShadow = true;
        this.groomHead.add(gFace);

        // Gentle smiling eyes & warm blush
        [-0.08, 0.08].forEach(ex => {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), eyeMat);
            eye.position.set(ex, 0.02, 0.215);
            this.groomHead.add(eye);
        });
        const gSmile = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.009, 8, 16, Math.PI), eyeMat);
        gSmile.position.set(0, -0.055, 0.22);
        gSmile.rotation.z = Math.PI;
        this.groomHead.add(gSmile);

        // Classic Songkok / Peci Emerald Velvet
        const peci = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.238, 0.19, 24), peciMat);
        peci.position.set(0, 0.175, -0.01);
        peci.rotation.x = -0.08;
        this.groomHead.add(peci);

        const peciBand = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.012, 8, 28), goldTrimMat);
        peciBand.rotation.x = Math.PI / 2 - 0.08;
        peciBand.position.set(0, 0.095, -0.005);
        this.groomHead.add(peciBand);

        this.groomBody.add(this.groomHead);
        this.coupleGroup.add(this.groomBody);

        // -------- BRIDE (MEMPELAI WANITA - SYAR'I HIJAB & FLOWING VEIL) --------
        this.brideBody = new THREE.Group();
        this.brideBody.position.set(0.56, 0, 0.06);
        this.brideBody.rotation.y = -0.25; // turned sweetly toward groom

        const gamisMat = new THREE.MeshStandardMaterial({ color: 0xfbf7f0, roughness: 0.68 });
        const hijabMat = new THREE.MeshStandardMaterial({ color: 0xe6eae2, roughness: 0.72 });
        const veilMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.55,
            transparent: true,
            opacity: 0.62,
            side: THREE.DoubleSide
        });

        // Graceful flowing tiered Gamis Syar'i skirt (LatheGeometry)
        const dressPts = [
            new THREE.Vector2(0.0, 0.0),
            new THREE.Vector2(0.58, 0.0),
            new THREE.Vector2(0.50, 0.35),
            new THREE.Vector2(0.39, 0.78),
            new THREE.Vector2(0.24, 1.12),
            new THREE.Vector2(0.27, 1.46),
            new THREE.Vector2(0.18, 1.56),
            new THREE.Vector2(0.0, 1.56)
        ];
        const dress = new THREE.Mesh(new THREE.LatheGeometry(dressPts, 32), gamisMat);
        dress.castShadow = true;
        dress.receiveShadow = true;
        this.brideBody.add(dress);

        // Subtle champagne gold hem & waist ribbon accent
        const waistBelt = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.018, 10, 28), goldTrimMat);
        waistBelt.rotation.x = Math.PI / 2;
        waistBelt.position.y = 1.12;
        this.brideBody.add(waistBelt);

        const skirtTrim = new THREE.Mesh(new THREE.TorusGeometry(0.565, 0.014, 10, 36), goldTrimMat);
        skirtTrim.rotation.x = Math.PI / 2;
        skirtTrim.position.y = 0.02;
        this.brideBody.add(skirtTrim);

        // Modest sleeves meeting gently in front holding bridal bouquet
        const bArmGeo = new THREE.CylinderGeometry(0.068, 0.056, 0.52, 12);
        const bLArm = new THREE.Mesh(bArmGeo, gamisMat);
        bLArm.position.set(-0.26, 1.24, 0.14);
        bLArm.rotation.z = -0.38;
        bLArm.rotation.x = -0.78;
        this.brideBody.add(bLArm);

        const bRArm = new THREE.Mesh(bArmGeo, gamisMat);
        bRArm.position.set(0.26, 1.24, 0.14);
        bRArm.rotation.z = 0.38;
        bRArm.rotation.x = -0.78;
        this.brideBody.add(bRArm);

        // Bridal Bouquet of Ivory Jasmine, Soft Blush Roses & Sage Eucalyptus
        this.brideBouquet = new THREE.Group();
        this.brideBouquet.position.set(0, 1.13, 0.36);

        const bLeafMat = new THREE.MeshStandardMaterial({ color: 0x6b8264, roughness: 0.8 });
        const bRoseColors = [0xfffcf7, 0xf2d1cc, 0xeadac8, 0xf7e6e1];
        for (let i = 0; i < 6; i++) {
            const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), bLeafMat);
            const a = (i / 6) * Math.PI * 2;
            leaf.position.set(Math.cos(a) * 0.15, -0.02, Math.sin(a) * 0.14);
            this.brideBouquet.add(leaf);
        }
        for (let i = 0; i < 8; i++) {
            const rose = new THREE.Mesh(
                new THREE.DodecahedronGeometry(0.068, 0),
                new THREE.MeshStandardMaterial({ color: bRoseColors[i % bRoseColors.length], roughness: 0.65 })
            );
            const a = (i / 7) * Math.PI * 2;
            rose.position.set(i === 0 ? 0 : Math.cos(a) * 0.095, 0.06 + (i === 0 ? 0.04 : 0), i === 0 ? 0 : Math.sin(a) * 0.095);
            this.brideBouquet.add(rose);
        }
        this.brideBody.add(this.brideBouquet);

        // Bride Head with Modest Hijab, Floral Pearl Crown & Flowing Veil
        this.brideHead = new THREE.Group();
        this.brideHead.position.set(0, 1.78, 0);

        const bFace = new THREE.Mesh(new THREE.SphereGeometry(0.215, 24, 24), skinMat);
        bFace.position.z = 0.03;
        bFace.castShadow = true;
        this.brideHead.add(bFace);

        // Cute gentle closed/smiling eyes & soft blush
        [-0.072, 0.072].forEach(ex => {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 10), eyeMat);
            eye.position.set(ex, 0.015, 0.228);
            this.brideHead.add(eye);

            const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), blushMat);
            cheek.position.set(ex * 1.48, -0.035, 0.205);
            cheek.scale.set(1.2, 0.65, 0.5);
            this.brideHead.add(cheek);
        });
        const bSmile = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.008, 8, 16, Math.PI), eyeMat);
        bSmile.position.set(0, -0.055, 0.232);
        bSmile.rotation.z = Math.PI;
        this.brideHead.add(bSmile);

        // Hijab outer wrap covering head, neck & chest modestly
        const hijabHead = new THREE.Mesh(new THREE.SphereGeometry(0.258, 24, 24), hijabMat);
        hijabHead.position.set(0, 0.015, -0.035);
        hijabHead.scale.set(1.04, 1.06, 1.08);
        this.brideHead.add(hijabHead);

        const khimarPts = [
            new THREE.Vector2(0.0, -0.45),
            new THREE.Vector2(0.32, -0.35),
            new THREE.Vector2(0.28, -0.14),
            new THREE.Vector2(0.21, -0.02),
            new THREE.Vector2(0.0, -0.02)
        ];
        const khimar = new THREE.Mesh(new THREE.LatheGeometry(khimarPts, 24), hijabMat);
        khimar.position.set(0, -0.04, 0.01);
        this.brideHead.add(khimar);

        // Delicate golden pearl crown / floral wreath on top of hijab
        const crown = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.016, 10, 28, Math.PI), goldTrimMat);
        crown.position.set(0, 0.16, 0.08);
        crown.rotation.x = -0.38;
        this.brideHead.add(crown);

        for (let p = 0; p < 5; p++) {
            const ang = (p / 4) * Math.PI * 0.72 + Math.PI * 0.14;
            const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.25 }));
            pearl.position.set(Math.cos(ang) * 0.19, 0.17 + Math.sin(ang) * 0.15, 0.085);
            this.brideHead.add(pearl);
        }

        // Flowing translucent bridal veil draped softly behind hijab
        const veilGeo = new THREE.PlaneGeometry(0.72, 1.48, 12, 16);
        const vp = veilGeo.attributes.position;
        for (let i = 0; i < vp.count; i++) {
            const vx = vp.getX(i);
            const vy = vp.getY(i);
            // Taper slightly at top, flare softly downward
            const spread = 1.0 - (vy + 0.74) / 2.6;
            vp.setX(i, vx * (0.65 + spread * 0.55));
            vp.setZ(i, -Math.pow(vx, 2) * 0.6 - (0.74 - vy) * 0.12);
        }
        veilGeo.computeVertexNormals();
        this.brideVeil = new THREE.Mesh(veilGeo, veilMat);
        this.brideVeil.position.set(0, -0.52, -0.25);
        this.brideHead.add(this.brideVeil);

        this.brideBody.add(this.brideHead);
        this.coupleGroup.add(this.brideBody);

        this.worldGroup.add(this.coupleGroup);
    }

    buildDriftingPetals() {
        const shape = new THREE.Shape();
        shape.moveTo(0, -0.14);
        shape.bezierCurveTo(0.13, -0.08, 0.15, 0.07, 0, 0.17);
        shape.bezierCurveTo(-0.15, 0.07, -0.13, -0.08, 0, -0.14);

        const geo = new THREE.ShapeGeometry(shape, 8);
        const colors = [0xfffdf8, 0xf6dcd6, 0xede5d7, 0xe2e8de];

        for (let i = 0; i < 48; i++) {
            const mat = new THREE.MeshStandardMaterial({
                color: colors[i % colors.length],
                roughness: 0.7,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.85
            });
            const p = new THREE.Mesh(geo, mat);
            const s = 0.45 + Math.random() * 0.7;
            p.scale.setScalar(s);
            p.position.set((Math.random() - 0.5) * 14, Math.random() * 8 + 0.5, (Math.random() - 0.5) * 10);
            p.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            this.scene.add(p);

            this.petals.push({
                mesh: p,
                fallSpeed: 0.25 + Math.random() * 0.35,
                swaySpeed: 0.6 + Math.random() * 0.7,
                swayAmp: 0.005 + Math.random() * 0.006,
                rotX: (Math.random() - 0.5) * 0.8,
                rotY: (Math.random() - 0.5) * 0.8,
                phase: Math.random() * Math.PI * 2
            });
        }
    }

    buildGoldenFireflies() {
        const count = 130;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 14;
            positions[i * 3 + 1] = 0.5 + Math.random() * 6.5;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const mat = new THREE.PointsMaterial({
            color: 0xffe49e,
            size: 0.095,
            transparent: true,
            opacity: 0.72,
            depthWrite: false
        });

        this.fireflies = new THREE.Points(geo, mat);
        this.scene.add(this.fireflies);
    }

    unlockScene() {
        this.isOpened = true;
    }

    bindEvents() {
        window.addEventListener('resize', () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            this.camera.aspect = w / h;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(w, h);
        });

        window.addEventListener('scroll', () => {
            const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            this.targetScrollProgress = Math.min(1, Math.max(0, window.scrollY / max));
        }, { passive: true });

        window.addEventListener('pointermove', (e) => {
            this.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
            this.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
            if (this.isDragging) {
                this.targetDragRotY += (e.clientX - this.dragStartX) * 0.008;
                this.dragStartX = e.clientX;
            }
        }, { passive: true });

        window.addEventListener('pointerdown', (e) => {
            if (e.target.closest('button, a, input, textarea, select')) return;
            this.isDragging = true;
            this.dragStartX = e.clientX;
        }, { passive: true });

        window.addEventListener('pointerup', () => {
            this.isDragging = false;
        }, { passive: true });
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const delta = Math.min(this.clock.getDelta(), 0.05);
        const t = this.clock.elapsedTime;

        this.scrollProgress += (this.targetScrollProgress - this.scrollProgress) * 0.05;
        this.smoothPointerX += (this.pointerX - this.smoothPointerX) * 0.04;
        this.smoothPointerY += (this.pointerY - this.smoothPointerY) * 0.04;
        this.dragRotY += (this.targetDragRotY - this.dragRotY) * 0.08;
        this.openBlend += ((this.isOpened ? 1 : 0) - this.openBlend) * 0.035;

        // Scrollytelling romantic garden camera sweep
        const s = this.scrollProgress;
        const baseZ = 10.6 - this.openBlend * 3.1; // glides closer to couple once opened!
        const camX = Math.sin(s * Math.PI * 1.65) * 3.2 + this.smoothPointerX * 0.45;
        const camY = 2.05 + Math.sin(s * Math.PI) * 0.9 - this.smoothPointerY * 0.2;
        const camZ = baseZ - Math.sin(s * Math.PI * 0.9) * 1.4;

        this.camera.position.set(camX, camY, camZ);
        this.camera.lookAt(0, 1.55 - s * 0.15, -0.3);

        // Orbit world gently with user drag
        if (this.worldGroup) {
            this.worldGroup.rotation.y = this.dragRotY + Math.sin(t * 0.12) * 0.03;
        }

        // ---- COUPLE LIVING ANIMATION ----
        if (this.groomBody && this.groomHead) {
            this.groomBody.position.y = Math.sin(t * 1.6) * 0.025;
            this.groomHead.rotation.y = 0.28 + Math.sin(t * 0.55) * 0.18;
            this.groomHead.rotation.z = Math.sin(t * 0.42) * 0.05;
        }
        if (this.groomRightArm) {
            this.groomRightArm.rotation.z = Math.sin(t * 0.9) * 0.04;
        }

        if (this.brideBody && this.brideHead) {
            this.brideBody.position.y = Math.sin(t * 1.6 + 0.6) * 0.025;
            this.brideHead.rotation.y = -0.28 + Math.sin(t * 0.55 + 0.8) * 0.16;
            this.brideHead.rotation.z = Math.sin(t * 0.48 + 1.0) * 0.05;
        }
        if (this.brideVeil) {
            this.brideVeil.rotation.x = 0.12 + Math.sin(t * 1.1) * 0.065;
            this.brideVeil.rotation.z = Math.sin(t * 0.8) * 0.04;
        }
        if (this.brideBouquet) {
            this.brideBouquet.rotation.z = Math.sin(t * 1.0) * 0.04;
        }

        // ---- GARDEN AMBIENT MOTION ----
        this.hangingLanterns.forEach((l, i) => {
            l.rotation.z = Math.sin(t * 0.9 + i * 1.5) * 0.06;
        });

        this.pathLanternLights.forEach((pl, i) => {
            pl.intensity = (i < 2 ? 0.6 : 0.42) + Math.sin(t * 3.2 + i * 1.3) * 0.12;
        });

        this.swayingTrees.forEach(tr => {
            tr.mesh.rotation.z = Math.sin(t * 0.75 + tr.phase) * tr.amp;
        });

        this.petals.forEach(p => {
            p.mesh.position.y -= p.fallSpeed * delta;
            p.mesh.position.x += Math.sin(t * p.swaySpeed + p.phase) * p.swayAmp;
            p.mesh.rotation.x += p.rotX * delta;
            p.mesh.rotation.y += p.rotY * delta;
            if (p.mesh.position.y < 0.05) {
                p.mesh.position.y = 7.5 + Math.random() * 1.5;
                p.mesh.position.x = (Math.random() - 0.5) * 14;
            }
        });

        if (this.fireflies) {
            this.fireflies.rotation.y = t * 0.025;
            this.fireflies.position.y = Math.sin(t * 0.35) * 0.25;
        }

        this.renderer.render(this.scene, this.camera);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.islamicWedding3D = new IslamicGarden3D();
});
