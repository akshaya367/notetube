async function test() {
  const url = 'https://www.youtube.com/watch?v=M7FIvfx5J10';
  const oembed = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
  try {
    const res = await fetch(oembed);
    const data = await res.json();
    console.log("Oembed data:", data);
  } catch (err) {
    console.error(err);
  }
}
test();
