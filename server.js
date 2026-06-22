const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
	console.log(`${req.method} ${req.url}`);
	next();
});

app.use(express.static('public', {
	setHeaders: (res, filePath) => {
		if (filePath.endsWith('.glb')) {
			res.setHeader('Content-Type', 'model/gltf-binary');
		}
		if (filePath.endsWith('.obj')) {
			res.setHeader('Content-Type', 'text/plain');
		}
		if (filePath.endsWith('.mtl')) {
			res.setHeader('Content-Type', 'text/plain');
		}
		if (filePath.endsWith('.mov')) {
			res.setHeader('Content-Type', 'video/quicktime');
		}
	}
}));

app.get('/check-model', (req, res) => {
	const glbPath = path.join(__dirname, 'public', 'models', 'zond.glb');
	res.json({
		glb: fs.existsSync(glbPath),
		glbPath: '/models/zond.glb'
	});
});

app.listen(PORT, () => {
	console.log(`\n  GeoProbe server: http://localhost:${PORT}\n`);
});
