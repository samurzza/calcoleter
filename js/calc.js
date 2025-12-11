let spanAll = document.querySelectorAll(`.linThree span`);

let calc = document.querySelector(`.linTwo .calc`);

for (let i = 0; i < spanAll.length; i++) {
  spanAll[i].addEventListener(`click`, function () {
    switch (spanAll[i].textContent) {
      case `DEL`:
        del();
        break;
      case `RESET`:
        Rest();
        break;
      case `=`:
        icwol();
        break;

      default:
        val(spanAll[i].textContent);
      // console.log(spanAll[i].textContent);
    }

    function icwol() {
      try {
        let c = math.evaluate(calc.textContent);
        calc.textContent = c;
      } catch (error) {
        calc.textContent = `error`;
        console.log(error);
      }
    }

    function Rest() {
      calc.textContent = ``;
    }

    function del() {
      let d = calc.textContent;
      calc.textContent = calc.textContent.substring(0, d.length - 1);
    }

    function val(val) {
      calc.textContent = calc.textContent + val;
    }
  });
}
