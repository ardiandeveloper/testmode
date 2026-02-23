// Konfigurasi API Sakurupiah
const SAKU_CONFIG = {
    api_id: 'ID-1380164317',
    api_key: 'KEY-rMWOT0CO0jgcy9whfSz0Ghy9pqyQQ',
    baseUrl: 'https://sakurupiah.id/api' 
};

/**
 * Mengambil Saldo Merchant
 */
async function getMerchantBalance() {
    const formData = new FormData();
    formData.append('api_id', SAKU_CONFIG.api_id);
    formData.append('method', 'balance');

    const response = await fetch(`${SAKU_CONFIG.baseUrl}/check_balance.php`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${SAKU_CONFIG.api_key}` },
        body: formData
    });
    return await response.json();
}

/**
 * Mengambil Daftar Metode Pembayaran
 */
async function getPaymentMethods() {
    const formData = new FormData();
    formData.append('api_id', SAKU_CONFIG.api_id);
    formData.append('method', 'list');

    const response = await fetch(`${SAKU_CONFIG.baseUrl}/list-payment.php`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${SAKU_CONFIG.api_key}` },
        body: formData
    });
    return await response.json();
}

/**
 * Membuat Invoice / Generate QRIS
 * @param {string} amount - Jumlah nominal
 * @param {string} methodCode - Kode channel (misal: QRISC)
 */
async function createSakuInvoice(amount, methodCode = 'QRISC') {
    const merchant_ref = "REF" + Math.floor(Date.now() / 1000);
    
    // Generate Signature: api_id + merchant_ref + amount
    const rawSignature = SAKU_CONFIG.api_id + merchant_ref + amount;
    const signature = CryptoJS.HmacSHA256(rawSignature, SAKU_CONFIG.api_key).toString();

    const formData = new FormData();
    formData.append('api_id', SAKU_CONFIG.api_id);
    formData.append('method', methodCode);
    formData.append('amount', amount);
    formData.append('merchant_ref', merchant_ref);
    formData.append('signature', signature);
    formData.append('phone', '628123456789'); // Data statis atau ambil dari profile user
    formData.append('callback_url', 'https://webhook.site/test');
    formData.append('return_url', window.location.href);

    const response = await fetch(`${SAKU_CONFIG.baseUrl}/create.php`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${SAKU_CONFIG.api_key}` },
        body: formData
    });
    return await response.json();
}