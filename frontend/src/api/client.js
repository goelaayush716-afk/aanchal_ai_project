const SESSION_STORAGE_KEY = 'luvia_session_id';

export function getSessionId() {
  try {
    let existing = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!existing || !/^[a-zA-Z0-9_-]{6,80}$/.test(existing)) {
      const randomPart =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      existing = `luv-${randomPart}`;
      window.localStorage.setItem(SESSION_STORAGE_KEY, existing);
    }
    return existing;
  } catch {
    return 'guest-default';
  }
}

async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    'x-session-id': getSessionId(),
    ...(options.headers || {}),
  };

  const response = await fetch(`/api${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || 'Request failed');
    error.status = response.status;
    throw error;
  }

  return data;
}

export function fetchCollectionProducts() {
  return request('/products?collection=true');
}

export function fetchProductByKey(key) {
  return request(`/products/${encodeURIComponent(key)}`);
}

export function fetchPricingTiers() {
  return request('/pricing');
}

export function fetchTestimonials() {
  return request('/testimonials');
}

export function subscribeVip(email) {
  return request('/vip/subscribe', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export function fetchCart() {
  return request('/cart');
}

export function addToCart(payload) {
  return request('/cart', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateCartItem(id, payload) {
  return request(`/cart/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function removeCartItem(id) {
  return request(`/cart/${id}`, {
    method: 'DELETE',
  });
}

export function placeOrder(payload) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
