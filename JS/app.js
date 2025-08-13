function timer(minutes) {
  let sec = minutes * 60;

  let interval = setInterval(() => {
    let m = String(Math.floor(sec / 60)).padStart(2, '0');
    let s = String(sec % 60).padStart(2, '0');

    console.clear();
    console.log(`${m}:${s}`);

    if (sec === 0) {
      clearInterval(interval); 
    } else {
      sec--;
    }
  }, 1000);
}

timer(.5);