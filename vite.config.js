const { defineConfig } = require('vite')
const react = require('@vitejs/plugin-react') // usa '@vitejs/plugin-react' o '@vitejs/plugin-react-swc' según lo que instalaste

module.exports = defineConfig({
  plugins: [react()],
})