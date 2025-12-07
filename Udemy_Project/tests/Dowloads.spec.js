import { test, expect } from '@playwright/test';

test.only('Downloads file', async ({ page }) => {



 

   await page.goto("https://commitquality.com/practice-file-download");

   const waitForDownLoadEvent = page.waitForEvent('download');

   await page.getByRole('button', { name: 'Download File' }).click();

   const download = await waitForDownLoadEvent;
   await download.saveAs("./"+ download.suggestedFilename());
   console.log("File downloaded successfully");
    
       

});