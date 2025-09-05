// 1. حفظ الكوكي (مع اسم، قيمة، وتاريخ انتهاء اختياري)
function setCookie(cookieName, cookieValue, expiryDate) {
    let cookie = `${cookieName}=${cookieValue}`; // كتابة الكوكي: الاسم=القيمة

    if (expiryDate) {
        cookie += `; expires=${expiryDate}`; // إضافة تاريخ انتهاء إذا وُجد
    }

    document.cookie = cookie; // حفظ الكوكي
}

// 2. استرجاع الكوكي بناءً على الاسم
function getCookie(cookieName) {
    const cookies = document.cookie.split("; "); // تقسيم كل الكوكيز
    for (let i = 0; i < cookies.length; i++) {
        const [name, value] = cookies[i].split("="); // فصل الاسم عن القيمة
        if (name === cookieName) {
            return value; // إرجاع القيمة إذا تطابق الاسم
        }
    }
    return null; // إذا لم يتم العثور عليه
}

// 3. حذف الكوكي
function deleteCookie(cookieName) {
    // لحذف الكوكي، نعطيه تاريخ انتهاء قديم
    document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC`;
}

// 4. إرجاع جميع الكوكيز على شكل قائمة
function allCookieList() {
    return document.cookie.split("; "); // ترجع مصفوفة فيها كل الكوكيز
}

// 5. التحقق هل الكوكي موجود أم لا
function hasCookie(cookieName) {
    const cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        const [name] = cookies[i].split("=");
        if (name === cookieName) {
            return true; // إذا وجد الكوكي
        }
    }
    return false; // إذا لم يوجد
}
// تجريب كل الدوال تلقائياً بدون أزرار

// 1. حفظ كُوكي
setCookie("testCookie", "HelloWorld", "Tue, 10 Sep 2025 12:00:00 UTC");
console.log("Cookie 'testCookie' set.");

// 2. استرجاع الكوكي
let value = getCookie("testCookie");
console.log("Retrieved Cookie Value:", value);

// 3. التحقق من وجود الكوكي
let exists = hasCookie("testCookie");
console.log("Does 'testCookie' exist?", exists);

// 4. طباعة جميع الكوكيز
let all = allCookieList();
console.log("All Cookies:", all);

// 5. حذف الكوكي
deleteCookie("testCookie");
console.log("Deleted 'testCookie'");

// 6. تأكيد الحذف
let afterDelete = hasCookie("testCookie");
console.log("Exists after delete?", afterDelete);
