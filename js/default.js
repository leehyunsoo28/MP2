//const screens = document.querySelectorAll('.screen');
//    let current = 0;
//    let locked = false;
//
//    window.addEventListener('wheel', (e) => {
//      if (locked) return;
//
//      if (e.deltaY > 0 && current < screens.length - 1) {
//        current++;
//      } else if (e.deltaY < 0 && current > 0) {
//        current--;
//      } else {
//        return;
//      }
//
//      locked = true;
//      screens.forEach((el, idx) => {
//        el.classList.toggle('active', idx === current);
//      });
//
//      setTimeout(() => { locked = false; }, 400);
//    }, { passive: true });
//
//
//
//
//
//
//
