import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-site-files',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            fs.mkdirSync(distDir, {recursive: true});
          }
          for (const file of [
            'about.html',
            'menu.html',
            'contact.html',
            'style.css',
            'script.js',
            'robots.txt',
            'sitemap.xml',
            'favicon.ico',
            'site.webmanifest',
          ]) {
            const src = path.resolve(__dirname, file);
            if (fs.existsSync(src)) {
              fs.copyFileSync(src, path.resolve(distDir, file));
            }
          }
          const srcAssets = path.resolve(__dirname, 'assets');
          if (fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, path.resolve(distDir, 'assets'), {
              recursive: true,
              force: true,
            });
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
