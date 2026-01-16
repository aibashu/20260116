const containerSnow = () => {
    // div.particle 要素を作成
    const particle = docukent.createElement('div');

    article.classList.add('particle');

  particle.style.left = `${Math.random() * 100}vw`;
  particle.style.top = `${Math.random() * 100}vh`;

  containerSnow.appendChild(particle);

  // 一定時間後に削除
  setTimeout(() => {
    particle.remove();
  }, 5000); // 5秒後に削除
}

setInterval(createParticle, 200);




