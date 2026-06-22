export function initHero() {
	const video = document.getElementById('heroVideo');
	const hero = document.getElementById('hero');

	const START_TIME = 97; // ← единый формат
	const END_TIME = 104; // ← единый формат
	let isLooping = false; // ← объявлена переменная

	function onLoaded() {
		video.currentTime = START_TIME;
	}

	video.addEventListener('loadedmetadata', function () {
		video.currentTime = START_TIME; // ← исправлено
	});

	video.addEventListener('timeupdate', function () {
		// Если дошли до конечной секунды - перематываем на старт
		if (video.currentTime >= END_TIME && !isLooping) {
			isLooping = true;
			video.currentTime = START_TIME; // ← исправлено
			video.play();
			isLooping = false;
		}
	});

	video.addEventListener('ended', function () {
		video.currentTime = START_TIME; // ← исправлено
		video.play();
	});

	function onScroll() {
		const rect = hero.getBoundingClientRect();
		const heroH = hero.offsetHeight;
		const scrolled = -rect.top;
		const progress = Math.max(0, Math.min(1, scrolled / heroH));

		if (video.readyState >= 2) {
			// Отключаем timeupdate на время скролла
			const newTime = START_TIME + progress * (END_TIME - START_TIME);
			if (Math.abs(video.currentTime - newTime) > 0.1) {
				video.currentTime = newTime;
			}
		}
	}

	// Запуск с задержкой, чтобы браузер успел загрузить метаданные
	setTimeout(() => {
		video.play().catch(e => console.log('Автозапуск заблокирован:', e));
	}, 100);

	window.addEventListener('scroll', onScroll, { passive: true });
}
