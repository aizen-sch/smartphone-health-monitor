// دالة لتوليد رقم عشوائي بين قيمة دنيا وقيمة قصوى
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// دالة لتحديث حالة الهاتف
function updateStatus() {
    // الحصول على العناصر من الصفحة باستخدام الـ id
    const batteryElement = document.getElementById('battery-status');
    const storageElement = document.getElementById('storage-status');
    const tempElement = document.getElementById('temp-status');

    // توليد بيانات وهمية عشوائية
    const battery = getRandomNumber(20, 100);
    const storage = getRandomNumber(10, 256);
    const temp = getRandomNumber(25, 45);

    // تحديث محتوى العناصر في الصفحة
    batteryElement.textContent = `${battery} %`;
    storageElement.textContent = `${storage} GB`;
    tempElement.textContent = `${temp} °C`;

    // تغيير لون البطارية بناءً على النسبة
    if (battery < 30) {
        batteryElement.style.color = '#dc3545'; // أحمر
    } else if (battery < 60) {
        batteryElement.style.color = '#ffc107'; // أصفر
    } else {
        batteryElement.style.color = '#28a745'; // أخضر
    }
}

// تحديث الحالة عند تحميل الصفحة أول مرة
updateStatus();

// تحديث الحالة كل 5 ثواني
setInterval(updateStatus, 5000);