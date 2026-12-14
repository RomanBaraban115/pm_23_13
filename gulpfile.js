const { src, dest, watch, series, parallel } = require('gulp');
const fileinclude = require('gulp-file-include');
const scss = require('gulp-sass')(require('sass'));
const cssnano = require('gulp-cssnano');
const rename = require('gulp-rename');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();

function bootstrapCSS() {
  return src('node_modules/bootstrap/dist/css/bootstrap.min.css')
    .pipe(dest('dist/css'));
}

function bootstrapJS() {
  return src('node_modules/bootstrap/dist/js/bootstrap.bundle.min.js')
    .pipe(dest('dist/js'));
}

function data() {
  return src('src/data.json')
    .pipe(dest('dist'))
    .pipe(browserSync.stream());
}

function html() {
  return src('src/index.html')
    .pipe(fileinclude({
      prefix: '@@',
      basepath: '@file'
    }))
    .pipe(dest('dist'))
    .pipe(browserSync.stream());
}

function styles() {
  return src('src/scss/main.scss')
    .pipe(scss().on('error', scss.logError))
    .pipe(cssnano())
    .pipe(rename('index.min.css'))
    .pipe(dest('dist/css'))
    .pipe(browserSync.stream());
}

function scripts() {
  return src('src/js/**/*.js')
    .pipe(concat('main.min.js'))
    .pipe(uglify())
    .pipe(dest('dist/js'))
    .pipe(browserSync.stream());
}

function images() {
  return src('src/imgs/**/*', { encoding: false })
    .pipe(imagemin())
    .pipe(dest('dist/imgs'));
}

function browsersync() {
  browserSync.init({
    server: {
      baseDir: 'dist/'
    },
    port: 3000,
    notify: false
  });
}

function watching() {
  watch(['src/*.html', 'src/app/**/*.html'], html);
  watch(['src/scss/**/*.scss'], styles);
  watch(['src/js/**/*.js'], scripts);
  watch(['src/imgs/**/*'], images);
  watch(['src/data.json'], data);
}

exports.bootstrapCSS = bootstrapCSS;
exports.bootstrapJS = bootstrapJS;
exports.data = data;
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.browsersync = browsersync;
exports.watching = watching;

exports.default = series(
  parallel(bootstrapCSS, bootstrapJS, data, html, styles, scripts, images),
  parallel(browsersync, watching)
);