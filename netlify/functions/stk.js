exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ message: "Method not allowed" }) };
  }
  try {
   const { phone, amount, customer, items } = JSON.parse(event.body || "{}");
const orderId = "GS" + Date.now();
console.log("NEW ORDER", JSON.stringify({ orderId, phone, amount, customer, items }));
    let p = String(phone || "").replace(/\D/g, "");
    if (p.startsWith("0")) p = "254" + p.slice(1);
    if (p.startsWith("+")) p = p.slice(1);
    const amt = Number(amount);
    if (!/^254[17]\d{8}$/.test(p) || !amt || amt < 1) {
      return { statusCode: 400, body: JSON.stringify({ message: "Invalid phone or amount" }) };
    }

    const authRes = await fetch("https://api.tuma.co.ke/auth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: process.env.TUMA_EMAIL,
        api_key: process.env.TUMA_API_KEY
      })
    });
    const auth = await authRes.json();
    const token = auth?.data?.token;
    if (!token) {
      return { statusCode: 401, body: JSON.stringify({ message: "Tuma auth failed", detail: auth }) };
    }

    const host = event.headers.host;
    const stkRes = await fetch("https://api.tuma.co.ke/payment/stk-push", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        amount: amt,
        phone: p,
        callback_url: `https://${host}/.netlify/functions/tuma-callback`,
       description: "Gavin Stores " + orderId
      })
    });
    const data = await stkRes.json();
    return { statusCode: stkRes.status, body: JSON.stringify({ orderId, ...data }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ message: e.message }) };
  }
};
