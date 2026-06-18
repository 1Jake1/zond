const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Логирование запросов
app.use((req, res, next) => {
	console.log(`📡 ${req.method} ${req.url}`);
	next();
});

// Раздаём статические файлы из папки public
app.use(express.static('public'));

// Проверка файлов (обновим для GLB)
app.get('/check-model', (req, res) => {
	const glbPath = path.join(__dirname, 'public', 'models', 'zond.glb');
	const glbExists = fs.existsSync(glbPath);

	res.json({
		glb: glbExists,
		glbPath: '/models/zond.glb',
		message: glbExists
			? '✅ GLB файл найден!'
			: '⚠️ Файл zond.glb не найден в папке public/models/',
	});
});

// Запуск
app.listen(PORT, () => {
	console.log(`
    ═══════════════════════════════════════════════
    🚀 Сервер запущен на http://localhost:${PORT}
    ───────────────────────────────────────────────
    📁 Поместите ваш GLB файл в: ./public/models/zond.glb
    ═══════════════════════════════════════════════
    `);
});
