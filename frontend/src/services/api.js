const API_BASE = import.meta.env.VITE_API_BASE_URL;

const parseResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
};

export const checkImei = async ({ imei, recaptchaToken }) => {
  const response = await fetch(`${API_BASE}/check-imei`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imei, recaptchaToken }),
  });

  return parseResponse(response);
};

export const reportImei = async (payload) => {
  const response = await fetch(`${API_BASE}/report-imei`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
};
