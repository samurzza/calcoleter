let swithc = document.querySelector(`.linOne span.swithc`);
let ball = document.querySelector(`.linOne span.swithc .ball`);
// let root = document.querySelector(`:root`);

swithc.addEventListener(`click`, function () {
  if (ball.classList.contains(`stepOne`)) {
    ball.classList.remove(`stepOne`);
    ball.classList = `ball stepTwo`;

    document.documentElement.style.setProperty(
      `--span`,
      `hsla(0, 0%, 0%, 1.00)`
    );

    document.documentElement.style.setProperty(
      `--BOTTONrED`,
      `hsl(25, 98%, 40%)`
    );
    document.documentElement.style.setProperty(`--BOTTON`, `hsl(0, 0%, 90%)`);
    document.documentElement.style.setProperty(
      `--BOTTOyy`,
      `hsla(184, 100%, 94%, 1.00)`
    );
    document.documentElement.style.setProperty(`--TEXT`, `hsl(0, 100%, 100%)`);
    document.documentElement.style.setProperty(
      `--TEXTtwo`,
      `hsla(0, 0%, 0%, 1.00)`
    );
    document.documentElement.style.setProperty(`--COLORoNE`, `hsl(0, 5%, 81%)`);
    document.documentElement.style.setProperty(
      `--COLORoNETWO`,
      `hsl(0, 0%, 93%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNETHREE`,
      `hsl(185, 42%, 37%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNEFOUR`,
      `hsl(0, 0%, 90%)`
    );
    // ______________________________________
    document.documentElement.style.setProperty(
      `--shadowOne`,
      `hsl(185, 58%, 25%)`
    );
    document.documentElement.style.setProperty(
      `--shadowTwo`,
      `hsl(35, 11%, 61%)`
    );
    document.documentElement.style.setProperty(
      `--shadowThree`,
      `hsl(25, 99%, 27%)`
    );
  } else if (ball.classList.contains(`stepTwo`)) {
    ball.classList.remove(`stepTwo`);
    ball.classList = `ball stepThree`;

    document.documentElement.style.setProperty(
      `--BOTTONrED`,
      `hsl(176, 100%, 44%)`
    );
    document.documentElement.style.setProperty(
      `--BOTTON`,
      `hsl(268, 47%, 21%)`
    );
    document.documentElement.style.setProperty(
      `--BOTTOyy`,
      `hsla(268, 26%, 31%, 1.00)`
    );
    document.documentElement.style.setProperty(`--TEXT`, `hsl(52, 100%, 62%)`);
    document.documentElement.style.setProperty(
      `--TEXTtwo`,
      `hsl(52, 100%, 62%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNE`,
      `hsl(268, 71%, 12%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNETWO`,
      `hsl(268, 71%, 12%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNETHREE`,
      `hsl(281, 89%, 26%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNEFOUR`,
      `hsl(268, 75%, 9%)`
    );
    document.documentElement.style.setProperty(`--span`, `hsl(52, 100%, 62%)`);
    // ______________________________________
    document.documentElement.style.setProperty(
      `--shadowOne`,
      `hsl(285, 91%, 52%)`
    );
    document.documentElement.style.setProperty(
      `--shadowTwo`,
      `hsl(290, 70%, 36%)`
    );
    document.documentElement.style.setProperty(
      `--shadowThree`,
      `hsl(177, 92%, 70%)`
    );
  } else if (ball.classList.contains(`stepThree`)) {
    ball.classList.remove(`stepThree`);
    ball.classList = `ball stepFour`;

    document.documentElement.style.setProperty(`--span`, `hsl(60, 8%, 10%);`);

    document.documentElement.style.setProperty(
      `--BOTTONrED`,
      `hsl(34, 96%, 46%)`
    );
    document.documentElement.style.setProperty(`--BOTTON`, `hsl(32, 22%, 85%)`);
    document.documentElement.style.setProperty(
      `--BOTTOyy`,
      ` hsl(32, 30%, 75%)  `
    );
    document.documentElement.style.setProperty(`--TEXT`, ` hsl(0, 0%, 100%); `);
    document.documentElement.style.setProperty(
      `--TEXTtwo`,
      `hsl(60, 14%, 5%) `
    );
    document.documentElement.style.setProperty(
      `--COLORoNE`,
      `hsl(33, 15%, 65%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNETWO`,
      `hsl(30, 12%, 78%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNETHREE`,
      `hsl(24, 35%, 55%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNEFOUR`,
      `hsl(34, 11%, 87%)`
    );
    // ______________________________________
    document.documentElement.style.setProperty(`--shadowOne`, `#6b6a72`);
    document.documentElement.style.setProperty(`--shadowTwo`, `#a49f9a`);
    document.documentElement.style.setProperty(`--shadowThree`, `#a85d00`);
  } else if (ball.classList.contains(`stepFour`)) {
    ball.classList.remove(`stepFour`);
    ball.classList = `ball stepFive`;

    document.documentElement.style.setProperty(`--span`, `hsl(0, 0%, 10%)`);

    document.documentElement.style.setProperty(
      `--BOTTONrED`,
      `hsl(145, 75%, 45%)`
    );
    document.documentElement.style.setProperty(`--BOTTON`, `hsl(0, 0%, 100%)`);
    document.documentElement.style.setProperty(`--BOTTOyy`, `hsl(0, 0%, 92%)`);
    document.documentElement.style.setProperty(`--TEXT`, `hsl(0, 0%, 100%)`);
    document.documentElement.style.setProperty(`--TEXTtwo`, `hsl(0, 0%, 10%)`);
    document.documentElement.style.setProperty(`--COLORoNE`, `hsl(0, 0%, 95%)`);
    document.documentElement.style.setProperty(
      `--COLORoNETWO`,
      `hsl(0, 0%, 100%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNETHREE`,
      `hsl(0, 0%, 15%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNEFOUR`,
      `hsl(0, 0%, 98%)`
    );
    // ______________________________________
    document.documentElement.style.setProperty(
      `--shadowOne`,
      `hsl(225, 20%, 35%)`
    );
    document.documentElement.style.setProperty(
      `--shadowTwo`,
      `hsl(0, 0%, 75%)`
    );
    document.documentElement.style.setProperty(
      `--shadowThree`,
      `hsl(150, 65%, 35%)`
    );
  } else if (ball.classList.contains(`stepFive`)) {
    ball.classList.remove(`stepFour`);
    ball.classList = `ball stepOne`;

    document.documentElement.style.setProperty(`--span`, `hsl(221, 14%, 31%)`);

    document.documentElement.style.setProperty(
      `--BOTTONrED`,
      `hsl(6, 63%, 50%)`
    );
    document.documentElement.style.setProperty(`--BOTTON`, `hsl(0, 0%, 90%)`);
    document.documentElement.style.setProperty(
      `--BOTTOyy`,
      `hsla(219, 100%, 84%, 0.88)`
    );
    document.documentElement.style.setProperty(`--TEXT`, `hsl(0, 100%, 100%)`);
    document.documentElement.style.setProperty(
      `--TEXTtwo`,
      `hsl(0, 100%, 100%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNE`,
      `hsl(223, 31%, 20%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNETWO`,
      `hsl(224, 36%, 15%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNETHREE`,
      `hsl(225, 21%, 49%)`
    );
    document.documentElement.style.setProperty(
      `--COLORoNEFOUR`,
      `hsl(222, 26%, 31%)`
    );
    // __________________________________________________
    document.documentElement.style.setProperty(
      `--shadowOne`,
      `hsl(224, 28%, 35%)`
    );
    document.documentElement.style.setProperty(
      `--shadowTwo`,
      `hsl(28, 16%, 65%)`
    );
    document.documentElement.style.setProperty(
      `--shadowThree`,
      `hsl(6, 70%, 34%)`
    );
  }
});
