const gulp = require('gulp');
const nunjucksRender = require('gulp-nunjucks-render');
const data = require('gulp-data');
const del = require('del');
const browserSync = require('browser-sync').create();

// Task to remove the dist folder
const clean = () => del(['dist']);

// Task to compile Nunjucks templates to HTML
const nunjucks = () => {
  return gulp.src('src/templates/pages/**/*.+(html|njk)')
    .pipe(data(() => require('./src/data/site.json')))
    .pipe(nunjucksRender({
      path: ['src/templates']
    }))
    .pipe(gulp.dest('dist'))
    .pipe(browserSync.stream());
};

// Task to move CSS files
const css = () => {
  return gulp.src('src/assets/css/**/*.css')
    .pipe(gulp.dest('dist/assets/css'))
    .pipe(browserSync.stream());
};

// Task to move JS files
const js = () => {
  return gulp.src('src/assets/js/**/*.js')
    .pipe(gulp.dest('dist/assets/js'))
    .pipe(browserSync.stream());
};

// Task to move image files
const images = () => {
  return gulp.src('src/assets/images/**/*')
    .pipe(gulp.dest('dist/assets/images'))
    .pipe(browserSync.stream());
};

// Watch for file changes and run tasks
const watchFiles = () => {
  browserSync.init({
    server: {
      baseDir: './dist'
    },
    notify: false
  });

  gulp.watch('src/templates/**/*.njk', nunjucks);
  gulp.watch('src/data/site.json', nunjucks);
  gulp.watch('src/assets/css/**/*.css', css);
  gulp.watch('src/assets/js/**/*.js', js);
  gulp.watch('src/assets/images/**/*', images);
};

// Define complex tasks
const build = gulp.series(clean, gulp.parallel(nunjucks, css, js, images));
const serve = gulp.series(build, watchFiles);

// Export tasks
exports.nunjucks = nunjucks;
exports.css = css;
exports.js = js;
exports.images = images;
exports.clean = clean;
exports.build = build;
exports.default = serve;