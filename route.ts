
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try{
    const { cart, email, name, notes } = await req.json();
    if(!Array.isArray(cart) || cart.length===0){
      return NextResponse.json({ error: "Empty cart" }, { status: 400 });
    }
    const products = await import("@/data/products.json");
    const map: Record<string, any> = Object.fromEntries(products.default.map((p:any)=>[p.id,p]));
    let amount = 0;
    for(const item of cart){
      const p = map[item.id]; if(!p) continue;
      const qty = Math.max(1, parseInt(item.qty) || 1);
      amount += p.price * qty;
    }
    if(amount<=0) return NextResponse.json({ error: "Invalid amount" }, { status: 400 });

    const apiKey = process.env.COINBASE_COMMERCE_API_KEY;
    if(!apiKey) return NextResponse.json({ error: "Server missing COINBASE_COMMERCE_API_KEY" }, { status: 500 });

    const payload = {
      name: "The PepSQuad Order",
      description: "Crypto payment for order created on The PepSQuad",
      local_price: { amount: amount.toFixed(2), currency: "USD" },
      pricing_type: "fixed_price",
      metadata: { email: email||"", name: name||"", notes: notes||"" },
      redirect_url: process.env.NEXT_PUBLIC_SUCCESS_URL || "https://example.com/success",
      cancel_url: process.env.NEXT_PUBLIC_CANCEL_URL || "https://example.com/cancel"
    };

    const res = await fetch("https://api.commerce.coinbase.com/charges", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-CC-Api-Key": apiKey, "X-CC-Version":"2018-03-22" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if(!res.ok) return NextResponse.json({ error: data?.error || "Failed to create charge" }, { status: 500 });
    const hosted_url = data?.data?.hosted_url || data?.hosted_url;
    return NextResponse.json({ hosted_url });
  }catch(e:any){
    return NextResponse.json({ error: e?.message || "Server error" }, { status: 500 });
  }
}
