const fs = require('fs');
const path = require('path');

const srcDir = '/Users/teja/.gemini/antigravity/brain/0c1d0164-d8ee-49be-83c3-12ebed39670f';
const destDir = '/Users/teja/Desktop/capstone-project/client/public/images';

const fileMap = {
    'paneer_tikka_masala_1772040190898.png': 'paneer_tikka_masala.png',
    'chicken_biryani_1772040293985.png': 'chicken_biryani.png',
    'chole_bhature_1772040705001.png': 'chole_bhature.png',
    'dal_makhani_1772040819309.png': 'dal_makhani.png',
    'fish_curry_1772041286364.png': 'fish_curry.png',
    'gulab_jamun_1772041431663.png': 'gulab_jamun.png',
    'idli_sambar_1772040348572.png': 'idli_sambar.png',
    'palak_paneer_1772040444937.png': 'palak_paneer.png',
    'pav_bhaji_1772041537568.png': 'pav_bhaji.png',
    'rasam_rice_1772041610357.png': 'rasam_rice.png'
};

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

for (const [srcFile, destFile] of Object.entries(fileMap)) {
    const srcPath = path.join(srcDir, srcFile);
    const destPath = path.join(destDir, destFile);
    if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`Copied ${destFile}`);
    } else {
        console.error(`Source not found: ${srcPath}`);
    }
}
