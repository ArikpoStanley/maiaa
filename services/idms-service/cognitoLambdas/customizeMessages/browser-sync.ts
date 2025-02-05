import browserSync from 'browser-sync';

browserSync.init({
  server: {
    baseDir: '.'
  },
  files: ['livedemo.html'],
  open: false,
  startPath: 'livedemo.html'
});
