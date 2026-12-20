import {defineConfig} from '@playwright/test'
export default defineConfig({testDir:'tests',timeout:90000,use:{channel:'msedge',baseURL:'http://127.0.0.1:3000'},webServer:[{command:'npx tsx tests/server.ts',url:'http://127.0.0.1:4080/api/v1/health'},{command:'npx next start frontend -H 127.0.0.1',url:'http://127.0.0.1:3000'}]})
