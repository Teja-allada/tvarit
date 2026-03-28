const urls = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Chicken_makhni.jpg/800px-Chicken_makhni.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Dosa_and_ghee.jpg/800px-Dosa_and_ghee.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/A_plate_of_chicken_biryani.jpg/800px-A_plate_of_chicken_biryani.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Paneer_Tikka_Masala_-_A_Culinary_Delight.jpg/800px-Paneer_Tikka_Masala_-_A_Culinary_Delight.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Idli_Sambar.JPG/800px-Idli_Sambar.JPG",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Palak_paneer_with_rice.jpg/800px-Palak_paneer_with_rice.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Chole_Bhature_delhi.jpg/800px-Chole_Bhature_delhi.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Dal_Makhani_at_New_Delhi.jpg/800px-Dal_Makhani_at_New_Delhi.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Kerala_Fish_Curry.jpg/800px-Kerala_Fish_Curry.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Gulab_jamun_%28pan_sweets%29.jpg/800px-Gulab_jamun_%28pan_sweets%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Pav_Bhaji.jpg/800px-Pav_Bhaji.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Rasam_and_Rice.jpg/800px-Rasam_and_Rice.jpg"
];

async function check() {
    for (const url of urls) {
        try {
            const res = await fetch(url, { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } });
            console.log(`${res.status} - ${url}`);
        } catch (e) {
            console.error(`ERROR: ${url}`);
        }
    }
}
check();
