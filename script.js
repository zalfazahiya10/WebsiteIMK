// DATASET GALERI POSTER
const ART_DATASETS = {
    1: {
        img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=500&auto=format&fit=crop",
        title: "Paisaje de Montaña (30 x 30)",
        desc: "Ilustración minimalista de montañas elegantes y modernas ideal para decoración de interiores."
    },
    2: {
        img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=500&auto=format&fit=crop",
        title: "Follaje Verde - Nordic (30 x 30)",
        desc: "Desain botani daun hijau segar gaya Skandinavia, sangat cocok untuk menghidupkan suasana kamar tidur."
    },
    3: {
        img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=500&auto=format&fit=crop",
        title: "Abstrak Arty Elegan (30 x 30)",
        desc: "Kombinasi warna-warni artistik modern yang sangat pas untuk dipajang di ruang tamu utama."
    }
};

// DATASET BANNER RECENT DAN POPULAR
const FEED_ITEMS = {
    recent: [
        { name: "Nordic Sunset", src: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=200&auto=format&fit=crop" },
        { name: "Ocean Wave Lines", src: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=200&auto=format&fit=crop" },
        { name: "Boho Leaf Art", src: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?q=80&w=200&auto=format&fit=crop" },
        { name: "Minimalist Geometry", src: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=200&auto=format&fit=crop" }
    ],
    popular: [
        { name: "Golden Abstract", src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop" },
        { name: "Forest Line Art", src: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=200&auto=format&fit=crop" },
        { name: "Abstract Sea", src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=200&auto=format&fit=crop" },
        { name: "Terracotta Vase", src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop" }
    ]
};

// JALANKAN OTOMATIS SAAT WEB DIBUKA
window.addEventListener('DOMContentLoaded', () => {
    toggleFeed('recent');
});

// 1. NAVIGATION TABS MANAGEMENT
function switchTab(targetTab) {
    document.querySelectorAll('.tab-view').forEach(view => view.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    
    const targetView = document.getElementById('view-' + targetTab);
    if (targetView) targetView.classList.add('active');
    
    const targetNav = document.getElementById('tab-' + targetTab);
    if (targetNav) targetNav.classList.add('active');
}

// 2. INTERAKTIF GANTI WARNA BINGKAI FRAME
function changeFrame(hexColor, element) {
    document.querySelectorAll('.color-node').forEach(node => node.classList.remove('active'));
    element.classList.add('active');
    document.getElementById('art-frame').style.borderColor = hexColor;
}

// 3. INTERAKTIF GANTI MAP PREVIEW
let mapToggleState = true;
function toggleMapType() {
    const mapImg = document.getElementById('map-img');
    if (mapToggleState) {
        mapImg.src = "https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/102.5,0.5,11,0/150x150?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTAwY3AyeW91YW00MWNtN3gifQ.9idNbe3Wf08vS6Y9vW9YHA";
    } else {
        mapImg.src = "https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/102.5,0.5,11,0/150x150?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTAwY3AyeW91YW00MWNtN3gifQ.9idNbe3Wf08vS6Y9vW9YHA";
    }
    mapToggleState = !mapToggleState;
}

// 4. INTERAKTIF SLIDER DOTS PROSDUK UTAMA
function changeSlide(slideIndex) {
    document.querySelectorAll('.dot-node').forEach(dot => dot.classList.remove('active'));
    document.getElementById('dot-' + slideIndex).classList.add('active');
    
    const targetData = ART_DATASETS[slideIndex];
    document.getElementById('showcase-img').src = targetData.img;
    document.getElementById('art-title').innerText = targetData.title;
    document.getElementById('art-desc').innerText = targetData.desc;
}

// 5. LOAD FEED RECENT / POPULAR DYNAMICALLY
function toggleFeed(feedType) {
    document.querySelectorAll('.feed-tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById('tab-feed-' + feedType).classList.add('active');
    
    const gridBox = document.getElementById('feed-grid-box');
    gridBox.innerHTML = "";
    
    FEED_ITEMS[feedType].forEach(item => {
        gridBox.innerHTML += `
            <div class="feed-card-node" onclick="alert('Membuka detail produk: ${item.name}')">
                <img src="${item.src}" class="feed-card-img" alt="${item.name}">
                <div class="feed-card-txt">${item.name}</div>
            </div>
        `;
    });
}

// 6. TOGGLE UTILITAS TOP BAR (Bookmark & Love)
function toggleUtil(type) {
    const icon = document.getElementById('icon-' + type);
    if (icon.classList.contains('fa-regular')) {
        icon.classList.replace('fa-regular', 'fa-solid');
        icon.style.color = type === 'heart' ? '#e11d48' : '#2b5797';
    } else {
        icon.classList.replace('fa-solid', 'fa-regular');
        icon.style.color = '#475569';
    }
}

// 7. FUNCTIONAL SEARCH ENGINE
function executeSearch() {
    const query = document.getElementById('query-input').value.toLowerCase();
    const renderBox = document.getElementById('search-result-render');
    
    if (query.trim() === "") {
        renderBox.innerHTML = "<p style='color: #ef4444;'>Kolom pencarian tidak boleh kosong!</p>";
        return;
    }
    
    if (query.includes("mar") || query.includes("laut") || query.includes("fol") || query.includes("daun")) {
        renderBox.innerHTML = `
            <p style='color: #10b981; font-weight: 700; margin-bottom: 15px;'>✔ Hasil Pencarian Ditemukan!</p>
            <div style='display:inline-block; background:#fff; border:2px solid #1a252f; border-radius:8px; padding:12px; cursor:pointer;' onclick="switchTab('home')">
                <img src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=100" style="border-radius:4px; vertical-align:middle; margin-right:10px; width:50px;">
                <span style="font-weight:700; font-size:13px;">Lihat Hasil Poster di Halaman Utama</span>
            </div>
        `;
    } else {
        renderBox.innerHTML = `<p style='color: #ef4444;'>Produk "${query}" tidak ditemukan pada katalog sistem.</p>`;
    }
}

// 8. LOGIKA CHATBOT OTOMATIS RESPONSIP
function toggleChatbot() {
    document.getElementById('chat-box').classList.toggle('show');
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') sendChatMessage();
}

function sendChatMessage() {
    const inputField = document.getElementById('chat-input');
    const chatBody = document.getElementById('chat-body');
    const userText = inputField.value.trim();
    
    if (userText === "") return;
    
    const userDiv = document.createElement('div');
    userDiv.className = 'message user-msg';
    userDiv.innerText = userText;
    chatBody.appendChild(userDiv);
    
    inputField.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
    
    setTimeout(() => {
        const botDiv = document.createElement('div');
        botDiv.className = 'message bot-msg';
        const pesanLower = userText.toLowerCase();
        
        if (pesanLower.includes('harga') || pesanLower.includes('size')) {
            botDiv.innerText = "Untuk daftar harga dan ukuran lengkap, kakak bisa langsung cek menu 'Sizes and prices' di navbar atas ya! Ada diskon gratis bingkai juga lho.";
        } else if (pesanLower.includes('bingkai') || pesanLower.includes('warna')) {
            botDiv.innerText = "Di halaman Home, kakak bisa simulasi ganti warna bingkai (hitam, kayu, dll) secara langsung sebelum membeli!";
        } else {
            botDiv.innerText = "Terima kasih pesannya! Kakak bisa tanyakan soal 'harga', 'ukuran', atau 'warna bingkai'. Fitur ini adalah simulasi sistem bantuan mandiri.";
        }
        
        chatBody.appendChild(botDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 800);
}