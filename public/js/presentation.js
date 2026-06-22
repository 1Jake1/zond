import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const descData = [
	{
		icon: '🔍',
		iconBg: 'linear-gradient(135deg,rgba(41,151,255,0.2),rgba(90,200,250,0.08))',
		title: 'GeoProbe',
		text: 'Зонд деформаций дорожной одежды. Точное измерение микродеформаций каждого слоя в реальном времени.',
		detail: 'Корпус из нержавеющей стали, диаметр 42 мм. Устанавливается в скважину диаметром 45 мм. Магниторезистивный принцип измерения обеспечивает высокую точность без контакта с грунтом.',
		tag: 'ОБЗОР',
		tagColor: 'rgba(41,151,255,0.15)',
		tagText: '#2997ff',
		img: '/images/zond-section.png',
		camY: 0,
		camZ: 7,
		rotY: 0,
		autoRotSpeed: 0.004,
	},
	{
		icon: '🔩',
		iconBg: 'linear-gradient(135deg,rgba(174,174,192,0.2),rgba(174,174,192,0.05))',
		title: 'Корпус из нержавеющей стали',
		text: 'Прочный корпус из нержавеющей стали выдерживает давление грунта и агрессивную среду. Заостренный наконечник обеспечивает свободное погружение.',
		detail: 'Материал: AISI 316L. Толщина стенки 2 мм. Верхняя крышка с герметичным вводом кабеля. Наконечник из закалённой стали.',
		tag: 'КОРПУС',
		tagColor: 'rgba(174,174,192,0.12)',
		tagText: '#aeaec2',
		img: '/images/zond-render.png',
		camY: 1.5,
		camZ: 6,
		rotY: 0.3,
		autoRotSpeed: 0.002,
	},
	{
		icon: '🧲',
		iconBg: 'linear-gradient(135deg,rgba(41,151,255,0.2),rgba(41,151,255,0.05))',
		title: 'Магнитные датчики',
		text: 'Неодимовые магниты (N52) в защитных кольцах устанавливаются на границах слоёв дорожной одежды. Смещение магнитов фиксируется сенсорной матрицей.',
		detail: 'До 12 пар датчиков. Диапазон измерений ±5 мм. Магнитный дипольный момент до 1.4 Тл. Магниторезистивные элементы Honeywell AH3503.',
		tag: 'ДАТЧИКИ',
		tagColor: 'rgba(41,151,255,0.12)',
		tagText: '#2997ff',
		img: '/images/maket/0010015.png',
		camY: 0.25,
		camZ: 5,
		rotY: -0.4,
		autoRotSpeed: 0.003,
	},
	{
		icon: '⚡',
		iconBg: 'linear-gradient(135deg,rgba(48,209,88,0.2),rgba(48,209,88,0.05))',
		title: 'Электроника',
		text: 'Внутри трубки — печатная плата с микроконтроллером ARM Cortex-M4, аналовыми фронтендами и модулем связи. Все компоненты герметично упакованы.',
		detail: 'Микроконтроллер STM32L476. 12-бит АЦП, 12 каналов датчиков. Потребление <50 мкВт в спящем режиме. Встроенный температурный датчик.',
		tag: 'ВНУТРИ КОРПУСА',
		tagColor: 'rgba(48,209,88,0.12)',
		tagText: '#30d158',
		img: '/images/zond-section.png',
		camY: -0.4,
		camZ: 4.5,
		rotY: 0.5,
		autoRotSpeed: 0.002,
	},
	{
		icon: '📡',
		iconBg: 'linear-gradient(135deg,rgba(255,159,10,0.2),rgba(255,159,10,0.05))',
		title: 'Беспроводная передача',
		text: 'На верхней крышке зонда расположен передающий модуль. Считывает показания всех датчиков и отправляет на сервер по LoRa или NB-IoT.',
		detail: 'LoRa 868 МГц / NB-IoT. Дальность до 15 км. Частота обновления: от 1 раза в час до 100 Гц. Литиевый аккумулятор 3.6V, 19Ач.',
		tag: 'СВЯЗЬ',
		tagColor: 'rgba(255,159,10,0.12)',
		tagText: '#ff9f0a',
		img: '/images/zond-render.jpg',
		camY: 2,
		camZ: 5.5,
		rotY: -0.3,
		autoRotSpeed: 0.002,
	},
];

function fitModel(model, height, multiplier) {
	model.rotation.z = Math.PI * 0.5;
	const box = new THREE.Box3().setFromObject(model);
	const size = box.getSize(new THREE.Vector3());
	const maxDim = Math.max(size.x, size.y, size.z);
	const targetSize = Math.min(height * multiplier, 8);
	const s = targetSize / maxDim;
	model.scale.setScalar(s);
	const center = box.getCenter(new THREE.Vector3());
	model.position.sub(center.multiplyScalar(s));
	return s;
}

export function initPresentation() {
	const stage = document.getElementById('stickyStage');
	const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
	renderer.setSize(stage.clientWidth, stage.clientHeight);
	renderer.toneMapping = THREE.ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1.6;
	stage.appendChild(renderer.domElement);

	const scene = new THREE.Scene();
	scene.background = new THREE.Color(0xffffff);
	const camera = new THREE.PerspectiveCamera(
		30,
		stage.clientWidth / stage.clientHeight,
		0.1,
		100,
	);
	camera.position.set(0, 0, 7);

	const ambient = new THREE.AmbientLight(0xffffff, 2.0);
	scene.add(ambient);
	const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1.8);
	scene.add(hemi);
	const dir1 = new THREE.DirectionalLight(0xffffff, 3.0);
	dir1.position.set(5, 8, 5);
	scene.add(dir1);
	const dir2 = new THREE.DirectionalLight(0x2997ff, 2.0);
	dir2.position.set(-4, -3, 3);
	scene.add(dir2);
	const warm = new THREE.PointLight(0xff9f0a, 2.0, 30);
	warm.position.set(2, -4, 4);
	scene.add(warm);
	const key = new THREE.DirectionalLight(0xffffff, 3.0);
	key.position.set(-3, 5, 8);
	scene.add(key);
	const fill = new THREE.DirectionalLight(0xffffff, 2.0);
	fill.position.set(6, -2, -4);
	scene.add(fill);
	const top = new THREE.PointLight(0xffffff, 3.0, 40);
	top.position.set(0, 10, 0);
	scene.add(top);
	const front = new THREE.PointLight(0xffffff, 2.5, 30);
	front.position.set(0, 0, 8);
	scene.add(front);
	const spot = new THREE.SpotLight(0xffffff, 4.0, 20, 0.4, 0.5);
	spot.position.set(0, 5, 6);
	spot.target.position.set(0, 0, 0);
	scene.add(spot);
	spot.target.updateMatrixWorld();

	let stageModel = null;
	let stageClone = null;

	function onResize() {
		const w = stage.clientWidth;
		const h = stage.clientHeight;
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
		renderer.setSize(w, h);
	}
	window.addEventListener('resize', onResize);

	new GLTFLoader().load('/models/zond.glb', (gltf) => {
		stageModel = gltf.scene;
		fitModel(stageModel, stage.clientHeight, 1.3);
		stageModel.position.x = -1.2;
		scene.add(stageModel);

		stageClone = gltf.scene.clone(true);
		stageClone.position.copy(stageModel.position);
		stageClone.rotation.copy(stageModel.rotation);
		stageClone.scale.copy(stageModel.scale);
		stageClone.position.x = 1.2;
		scene.add(stageClone);
	}, undefined, (err) => {
		console.error('Stage model load error:', err);
	});

	const sections = document.querySelectorAll('.scroll-section');
	const descCard = document.getElementById('descCard');
	const descIcon = document.getElementById('descIcon');
	const descTitle = document.getElementById('descTitle');
	const descText = document.getElementById('descText');
	const descDetail = document.getElementById('descDetail');
	const descTag = document.getElementById('descTag');
	const descImage = document.getElementById('descImage');
	const pDots = document.querySelectorAll('.p-dot');

	let currentStep = -1;
	let targetRotY = 0,
		targetCamY = 0,
		targetCamZ = 7;
	let curRotY = 0,
		curCamY = 0,
		curCamZ = 7;
	let autoSpeed = 0.004;

	function setStep(step) {
		if (step === currentStep) return;
		currentStep = step;
		const d = descData[step] || descData[0];

		descCard.classList.remove('show');
		setTimeout(() => {
			descIcon.textContent = d.icon;
			descIcon.style.background = d.iconBg;
			descTitle.textContent = d.title;
			descText.textContent = d.text;
			descDetail.textContent = d.detail;
			descTag.textContent = d.tag;
			descTag.style.background = d.tagColor;
			descTag.style.color = d.tagText;

			if (d.img) {
				descImage.src = d.img;
				descImage.alt = d.title;
				descImage.style.display = 'block';
			} else {
				descImage.style.display = 'none';
			}
			descCard.classList.add('show');
		}, 50);

		pDots.forEach((dot, i) => dot.classList.toggle('active', i === step));

		targetRotY = d.rotY || 0;
		targetCamY = d.camY || 0;
		targetCamZ = d.camZ || 7;
		autoSpeed = d.autoRotSpeed || 0.004;
	}

	function onScroll() {
		const scrollSections = document.getElementById('scrollSections');
		const rect = scrollSections.getBoundingClientRect();
		const totalH = scrollSections.offsetHeight - innerHeight;
		const scrolled = -rect.top;
		const progress = Math.max(0, Math.min(1, scrolled / totalH));
		const step = Math.min(4, Math.floor(progress * 5));
		setStep(step);

		const nav = document.getElementById('nav');
		nav.classList.toggle('hide', scrollY > lastSY && scrollY > 100);
		lastSY = scrollY;
	}
	let lastSY = 0;
	window.addEventListener('scroll', onScroll, { passive: true });

	pDots.forEach(dot => {
		dot.addEventListener('click', () => {
			const idx = parseInt(dot.dataset.idx);
			const target = sections[idx];
			if (target) target.scrollIntoView({ behavior: 'smooth' });
		});
	});

	(function loop() {
		requestAnimationFrame(loop);
		if (stageModel) {
			curRotY += (targetRotY - curRotY) * 0.04;
			curCamY += (targetCamY - curCamY) * 0.04;
			curCamZ += (targetCamZ - curCamZ) * 0.04;

			stageModel.rotation.y =
				curRotY + Math.sin(Date.now() * 0.0005) * 0.05;
			stageModel.rotation.x = Math.sin(Date.now() * 0.0003) * 0.02;
			if (stageClone) {
				stageClone.rotation.y = stageModel.rotation.y;
				stageClone.rotation.x = stageModel.rotation.x;
				stageClone.position.y = stageModel.position.y;
			}
			camera.position.y = curCamY;
			camera.position.z = curCamZ;
			camera.lookAt(0, 0, 0);
		}
		renderer.render(scene, camera);
	})();

	setStep(0);
	descCard.classList.add('show');
}
