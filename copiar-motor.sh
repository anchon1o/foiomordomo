cd "$(dirname "$0")" && { cat motor.js; echo "export { MOTOR };"; } | sed "/^if(typeof module/d" > supabase/functions/foi/motor.js
