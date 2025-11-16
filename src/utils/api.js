export const apiPost = async (url, body) => {
  const fullUrl = `${process.env.REACT_APP_BASE_URL}${url}`;

  const res = await fetch(fullUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return { ok: res.ok, data };
};
