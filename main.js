
const socials = [
  {
    icon: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png",
    title: "Instagram",
    description: "Сүрөттөрдү жана видеолорду бөлүшүүчү социалдык тармак."
  },
  {
    icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png",
    title: "Facebook",
    description: "Достор менен байланышып, постторду бөлүшүүгө мүмкүнчүлүк берүүчү сайт."
  },
  {
    icon: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg",
    title: "Twitter",
    description: "Кыска билдирүүлөрдү жана жаңылыктарды бөлүшүүчү платформа."
  },
  {
    icon: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg",
    title: "WhatsApp",
    description: "Мобилдик мессенджер, текст, сүрөт жана видео жөнөтүү мүмкүнчүлүгү бар."
  },
  {
    icon: "https://upload.wikimedia.org/wikipedia/en/a/a9/TikTok_logo.svg",
    title: "TikTok",
    description: "Кыска видеолорду жаратуу жана бөлүшүү платформасы."
  }
];

const container = document.getElementById("cards");

socials.forEach(item => {
  container.innerHTML += `
    <div class="card">
      <img src="${item.icon}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </div>
  `;
});