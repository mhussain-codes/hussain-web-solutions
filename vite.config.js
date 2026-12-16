import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
export default defineConfig({plugins:[react()],build:{target:'es2020',cssCodeSplit:true,rollupOptions:{output:{manualChunks(id){if(id.includes('node_modules/react')||id.includes('react-router'))return 'react-vendor'}}}}})
