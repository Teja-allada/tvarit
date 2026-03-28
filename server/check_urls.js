const urls = [
    "https://upload.wikimedia.org/wikipedia/commons/3/3c/Chicken_makhni.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/9/9f/Dosa_at_a_street-side_vendor.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/7/7c/Hyderabadi_Chicken_Biryani.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/e/e0/Paneer_Tikka_Masala_-_A_Culinary_Delight.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/1/11/Idli_Sambar.JPG",
    "https://upload.wikimedia.org/wikipedia/commons/c/cf/Palak_paneer_with_rice.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/9/91/Chole_Bhature_delhi.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/a/a4/Dal_Makhani_at_New_Delhi.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/41/Meen_Curry.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/c/c4/Gulab_jamun_%28pan_sweets%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/6/63/Pav_Bhaji.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/0/07/Rasam_and_Rice.jpg"
];

async function check() {
    for (const url of urls) {
        try {
            const res = await fetch(url, { method: 'HEAD' });
            console.log(`${res.status} - ${url}`);
        } catch (e) {
            console.error(`ERROR: ${url}`);
        }
    }
}
check();
