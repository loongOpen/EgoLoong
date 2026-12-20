import {copyFile} from 'node:fs/promises';
await copyFile('dist/index.html', 'docs/index.html');
