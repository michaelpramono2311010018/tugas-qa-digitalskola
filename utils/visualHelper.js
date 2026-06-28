const fs = require('fs');
const PNG = require('pngjs').PNG;
const pixelmatch = require('pixelmatch');

async function checkVisual(driver, screenshotName) {
    if (!fs.existsSync('./screenshots')) {
        fs.mkdirSync('./screenshots');
    }

    const screenshot = await driver.takeScreenshot();
    const actualPath = `./screenshots/actual_${screenshotName}.png`;
    const baselinePath = `./screenshots/baseline_${screenshotName}.png`;
    const diffPath = `./screenshots/diff_${screenshotName}.png`;

    fs.writeFileSync(actualPath, screenshot, 'base64');

    if (!fs.existsSync(baselinePath)) {
        fs.copyFileSync(actualPath, baselinePath);
        return true; 
    }

    const img1 = PNG.sync.read(fs.readFileSync(baselinePath));
    const img2 = PNG.sync.read(fs.readFileSync(actualPath));
    
    const { width, height } = img1;
    const diff = new PNG({ width, height });

    const numDiffPixels = pixelmatch(
        img1.data, img2.data, diff.data, width, height, { threshold: 0.1 }
    );

    fs.writeFileSync(diffPath, PNG.sync.write(diff));

    return numDiffPixels < 100;
}

module.exports = { checkVisual };