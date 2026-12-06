import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'fs'
import path from 'path'

// Automatikus APK lista generáló plugin
function autoApkListPlugin() {
  return {
    name: 'auto-apk-list',
    writeBundle(options) {
      const publicDir = path.resolve(__dirname, 'public')
      const outDir = options.dir || path.resolve(__dirname, 'dist')
      
      let apkList = []
      if (fs.existsSync(publicDir)) {
        const files = fs.readdirSync(publicDir)
        apkList = files
          .filter(file => file.toLowerCase().endsWith('.apk'))
          .map(file => {
            const stats = fs.statSync(path.join(publicDir, file))
            return {
              name: file,
              size: stats.size
            }
          })
      }
      
      fs.writeFileSync(
        path.join(outDir, 'apps.json'),
        JSON.stringify(apkList, null, 2)
      )
    }
  }
}

export default defineConfig({
  base: './',
  plugins: [vue(), autoApkListPlugin()]
})
