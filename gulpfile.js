const { src, dest, watch, series, parallel } = require('gulp');
const fileinclude = require('gulp-file-include');
const scss = require('gulp-sass')(require('sass'));
const cssnano = require('gulp-cssnano');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();

// Таск для обробки HTML
function html() {
  return src('src/index.html')
    .pipe(fileinclude({
      prefix: '@@',
      basepath: '@file'
    }))
    .pipe(dest('dist'))
    .pipe(browserSync.stream());
}

// Таск для компіляції SCSS у CSS з мініфікацією
function styles() {
  return src('src/scss/**/*.scss')
    .pipe(scss().on('error', scss.logError))
    .pipe(cssnano())
    .pipe(dest('dist/css'))
    .pipe(browserSync.stream());
}

// Таск для обробки JavaScript (об'єднання і мініфікація)
function scripts() {
  return src('src/js/**/*.js')
    .pipe(concat('main.min.js')) // об'єднує всі JS-файли в один
    .pipe(uglify())              // мініфікує
    .pipe(dest('dist/js'))
    .pipe(browserSync.stream());
}

// Таск для оптимізації зображень
function images() {
  return src('src/imgs/**/*', { encoding: false })
    .pipe(imagemin())
    .pipe(dest('dist/imgs'));
}

// Таск для автоматичної синхронізації з браузером (BrowserSync)
function browsersync() {
  browserSync.init({
    server: {
      baseDir: 'dist/'
    },
    port: 3000,
    notify: false
  });
}

// Таск для створення watcher, який відслідковує зміни у проєкті
function watching() {
  watch(['src/*.html', 'src/app/**/*.html'], html);
  watch(['src/scss/**/*.scss'], styles);
  watch(['src/js/**/*.js'], scripts);
  watch(['src/imgs/**/*'], images);
}

// Експорт тасків для окремого запуску за потреби
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.browsersync = browsersync;
exports.watching = watching;

// Загальний дефолтний таск
exports.default = series(
  parallel(html, styles, scripts, images),
  parallel(browsersync, watching)
);