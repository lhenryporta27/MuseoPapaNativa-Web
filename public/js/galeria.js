document.addEventListener("DOMContentLoaded", async () => {
    const contenedor = document.getElementById("listaComunidades");
    if (!contenedor) return;

    try {
        const res = await fetch("data/data.json");
        const data = await res.json();

        data.comunidades.forEach(c => {
        const card = document.createElement("div");
        card.classList.add("comunidad-card");
        card.innerHTML = `
            <img src="${c.imagen}" alt="${c.nombre}">
            <div class="info">
            <h4>${c.nombre}</h4>
            <p>${c.descripcion}</p>
            <span>${c.tipo} | ${c.poblacion} hab.</span>
            </div>
        `;
        contenedor.appendChild(card);
        });

        console.log("✅ Comunidades cargadas correctamente");
    } catch (error) {
        console.error("❌ Error al cargar el JSON:", error);
        contenedor.innerHTML = "<p>Error al cargar los datos.</p>";
    }
});
