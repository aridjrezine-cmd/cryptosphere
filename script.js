// مصفوفة تحتوي على بيانات العملات لتسهيل تحديثها
const cryptoData = {
    btc: { price: 64250.00, change: 2.4 },
    eth: { price: 3450.00, change: 1.8 },
    sol: { price: 145.25, change: -0.7 }
};

// دالة لمحاكاة تغير الأسعار الفوري في السوق
function simulateMarket() {
    for (let key in cryptoData) {
        // حساب نسبة تغير عشوائية صغيرة جداً
        const percentChange = (Math.random() - 0.5) * 0.4; // تغيير بين -0.2% و +0.2%
        
        // تحديث السعر
        cryptoData[key].price += cryptoData[key].price * (percentChange / 100);
        
        // تحديث النسبة الكلية
        cryptoData[key].change += percentChange;

        // تحديث واجهة المستخدم (DOM)
        const card = document.getElementById(key);
        if (card) {
            const priceTag = card.querySelector('.price');
            const changeTag = card.querySelector('.change');

            // تحديث النص الخاص بالسعر
            priceTag.innerText = `$${cryptoData[key].price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            
            // تحديث النسبة والتنسيق (أخضر للموجب وأحمر للسالب)
            const currentChange = cryptoData[key].change;
            changeTag.innerText = `${currentChange >= 0 ? '+' : ''}${currentChange.toFixed(2)}%`;
            
            if (currentChange >= 0) {
                changeTag.className = 'change positive';
            } else {
                changeTag.className = 'change negative';
            }

            // إضافة تأثير وميض بصري خفيف عند التحديث
            priceTag.style.color = percentChange >= 0 ? '#22c55e' : '#ef4444';
            setTimeout(() => {
                priceTag.style.color = '#ffffff';
            }, 300);
        }
    }
}

// تشغيل دالة التحديث كل 3 ثوانٍ لمحاكاة السوق المباشر
setInterval(simulateMarket, 3000);