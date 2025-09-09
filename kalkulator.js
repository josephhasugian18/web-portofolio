document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("calcForm");
  const inputsDiv = document.getElementById("inputs");
  const result = document.getElementById("result");

  form.addEventListener("change", (e) => {
    if (e.target.name === "shape") {
      const shape = e.target.value;
      let fields = "";

      if (shape === "persegi") {
        fields = `
          <label class="flex flex-col">Panjang:
            <input type="number" id="panjang" min="0" class="border rounded px-2 py-1" required>
          </label>
          <label class="flex flex-col">Lebar:
            <input type="number" id="lebar" min="0" class="border rounded px-2 py-1" required>
          </label>
          <p class="text-sm text-gray-600">Rumus: Panjang × Lebar</p>
        `;
      } else if (shape === "belahketupat") {
        fields = `
          <label class="flex flex-col">Diameter 1:
            <input type="number" id="d1" min="0" class="border rounded px-2 py-1" required>
          </label>
          <label class="flex flex-col">Diameter 2:
            <input type="number" id="d2" min="0" class="border rounded px-2 py-1" required>
          </label>
          <p class="text-sm text-gray-600">Rumus: (d1 × d2) / 2</p>
        `;
      } else if (shape === "segitiga") {
        fields = `
          <label class="flex flex-col">Alas:
            <input type="number" id="alas" min="0" class="border rounded px-2 py-1" required>
          </label>
          <label class="flex flex-col">Tinggi:
            <input type="number" id="tinggi" min="0" class="border rounded px-2 py-1" required>
          </label>
          <p class="text-sm text-gray-600">Rumus: (Alas × Tinggi) / 2</p>
        `;
      } else if (shape === "lingkaran") {
        fields = `
          <label class="flex flex-col">Jari-jari:
            <input type="number" id="jari" min="0" class="border rounded px-2 py-1" required>
          </label>
          <p class="text-sm text-gray-600">Rumus: π × r²</p>
        `;
      }
      else if (shape === "jajargenjang") {
    fields = `
        <label class="flex flex-col">Alas:
        <input type="number" id="alas" min="0" class="border rounded px-2 py-1" required>
        </label>
        <label class="flex flex-col">Tinggi:
        <input type="number" id="tinggi" min="0" class="border rounded px-2 py-1" required>
        </label>
    <p class="text-sm text-gray-600">Rumus: Alas × Tinggi</p>
    `;
  }

      inputsDiv.innerHTML = fields;
      result.textContent = "";
    }
  });
});

function calculateArea() {
  const shape = document.querySelector('input[name="shape"]:checked');
  const result = document.getElementById("result");

  if (!shape) {
    result.textContent = "Pilih bangun datar terlebih dahulu.";
    return;
  }

  let luas = 0;

  if (shape.value === "persegi") {
    const panjang = parseFloat(document.getElementById("panjang").value);
    const lebar = parseFloat(document.getElementById("lebar").value);
    luas = panjang * lebar;
  } else if (shape.value === "belahketupat") {
    const d1 = parseFloat(document.getElementById("d1").value);
    const d2 = parseFloat(document.getElementById("d2").value);
    luas = (d1 * d2) / 2;
  } else if (shape.value === "segitiga") {
    const alas = parseFloat(document.getElementById("alas").value);
    const tinggi = parseFloat(document.getElementById("tinggi").value);
    luas = (alas * tinggi) / 2;
  } else if (shape.value === "lingkaran") {
    const jari = parseFloat(document.getElementById("jari").value);
    luas = Math.PI * jari * jari;
  } else if (shape.value === "jajargenjang") {
  const alas = parseFloat(document.getElementById("alas").value);
  const tinggi = parseFloat(document.getElementById("tinggi").value);
  luas = alas * tinggi;
}

  if (!isNaN(luas)) {
    result.textContent = `Luas = ${luas.toFixed(2)}`;
  } else {
    result.textContent = "Lengkapi input terlebih dahulu.";
  }
}
