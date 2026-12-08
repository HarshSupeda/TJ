import { defineConfig } from '@playwright/test';
export default defineConfig({testDir:'tests',fullyParallel:false,use:{baseURL:'http://localhost:3000',channel:'chrome',headless:true},webServer:{command:'npm run start',url:'http://localhost:3000',reuseExistingServer:true,timeout:30000},reporter:'list'});
