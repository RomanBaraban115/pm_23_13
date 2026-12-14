const { src, dest, watch, series, parallel } = require('gulp');
const fileinclude = require('gulp-file-include');
const scss = require('gulp-sass')(require('sass'));
const cssnano = require('gulp-cssnano');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();
const rename = require('gulp-rename');

// 1. Копіювання мініфікованого CSS Bootstrap
function bootstrapCSS() {
  return src('node_modules/bootstrap/dist/css/bootstrap.min.css')
    .pipe(dest('dist/css'));
}

// 2. Копіювання мініфікованого JS Bootstrap
function bootstrapJS() {
  return src('node_modules/bootstrap/dist/js/bootstrap.bundle.min.js')
    .pipe(dest('dist/js'));
}

// 3. Обробка HTML
function html() {
  return src('src/index.html')
    .pipe(fileinclude({
      prefix: '@@',
      basepath: '@file'
    }))
    .pipe(dest('dist'))
    .pipe(browserSync.stream());
}

// 4. Компіляція власного SCSS у CSS
function styles() {
  return src('src/scss/main.scss')
    .pipe(scss().on('error', scss.logError))
    .pipe(cssnano())
    .pipe(rename('index.min.css'))
    .pipe(dest('dist/css'))
    .pipe(browserSync.stream());
}

// 5. Обробка власного JS
function scripts() {
  return src('src/js/**/*.js')
    .pipe(concat('main.min.js'))
    .pipe(uglify())
    .pipe(dest('dist/js'))
    .pipe(browserSync.stream());
}

// 6. Оптимізація зображень
function images() {
  return src('src/imgs/**/*', { encoding: false })
    .pipe(imagemin())
    .pipe(dest('dist/imgs'));
}

// 7. BrowserSync
function browsersync() {
  browserSync.init({
    server: { baseDir: 'dist/' },
    port: 3000,
    notify: false
  });
}

// 8. Watcher
function watching() {
  watch(['src/*.html', 'src/app/**/*.html'], html);
  watch(['src/scss/**/*.scss'], styles);
  watch(['src/js/**/*.js'], scripts);
  watch(['src/imgs/**/*'], images);
}

// Експорти
exports.bootstrapCSS = bootstrapCSS;
exports.bootstrapJS = bootstrapJS;
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.browsersync = browsersync;
exports.watching = watching;

// Головний сценарій збірки
exports.default = series(
  parallel(bootstrapCSS, bootstrapJS, html, styles, scripts, images),
  parallel(browsersync, watching)
);