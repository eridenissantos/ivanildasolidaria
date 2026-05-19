const API_URL = "https://script.google.com/macros/s/AKfycbzaaB4FjXrWV7VWqBiGHf3AL0Q-Ik4B4TVizBDHwQw_CRKVFmFoWCByZ7pefC9Qy6pB7Q/exec";

const loader = document.querySelector(".loader");

fetch(API_URL)
  .then(res => res.json())
  .then(data => {

    const container = document.getElementById("patrocinadores");
    
    data.forEach(item => {
    
      // 🔥 FILTRO
      if (item.status !== "ativo") return;

      let link = item.link;

      // 🔥 TRATAR WHATSAPP
      if (!link.includes("http")) {
        link = `https://wa.me/${link}`;
      }

      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${item.imagem}" loading="lazy"
        onerror="this.src='../img/placeholder.webp'">

        <h3>${item.nome}</h3>

        <a href="${link}" target="_blank">VISITAR</a>
      `;

      container.appendChild(card);
      
    });
     
    loader.style.display ="none";

  })
  .catch(err => console.error("Erro:", err));