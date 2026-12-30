cd "$(dirname "$0")" && { cat motor.js; sed "s/(typeof MOTOR!==.undefined.?MOTOR:require(.\.\/motor\.js.))/(MOTOR)/" outros.js; echo "export { MOTOR };"; } | sed "/^if(typeof module/d" > supabase/functions/foi/motor.js
# a subida ten un tope de 64 KB: se hai esbuild, o motor vai comprimido
E=${ESBUILD:-/tmp/w/node_modules/.bin/esbuild}; F=supabase/functions/foi/motor.js
[ -x "$E" ] && "$E" $F --minify --charset=utf8 --format=esm --outfile=$F.min >/dev/null 2>&1 && mv $F.min $F || true
