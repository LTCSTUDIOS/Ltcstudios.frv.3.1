// Loaded only by the local integration test, never imported by the application.
const original = global.fetch;
global.fetch = async (input, init) => {
  const request = new Request(input,init);
  const url = new URL(request.url);
  if (["api.stripe.com","api.resend.com"].includes(url.hostname)) {
    return original("http://127.0.0.1:3662"+url.pathname+url.search,{
      method:request.method,
      headers:{"Idempotency-Key":request.headers.get("Idempotency-Key")??""},
      body:request.method==="POST"?await request.text():undefined,
    });
  }
  if(url.hostname!=="127.0.0.1") throw new Error("Offline test");
  return original(input,init);
};
