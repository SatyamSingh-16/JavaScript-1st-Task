var sounds = {
  dog:   'dog.mp3',
  clap:  'clap.mp3',
  pop:   'pop.mp3',
  laugh: 'laugh.mp3'
};
var buttons = document.querySelectorAll('.sound-btn');
var volumeSlider = document.getElementById('volume');
var muteBtn = document.getElementById('mute');

var volume = parseFloat(volumeSlider.value) || 0.8;
var muted = false;

function playSound(name) {
  var path = sounds[name];
  if (!path) {
    console.log('No sound for', name);
    return;
  }
  var audio = new Audio(path);
  audio.volume = muted ? 0 : volume;
  audio.play().catch(function(err){
    console.log('Play error:', err);
  });
}

for (var i = 0; i < buttons.length; i++) {
  (function(btn){
    btn.addEventListener('click', function(){
      var soundName = btn.getAttribute('data-sound');
      playSound(soundName);

      btn.style.opacity = '0.85';
      setTimeout(function(){ btn.style.opacity = ''; }, 120);
    });
  })(buttons[i]);
}

volumeSlider.addEventListener('input', function(){
  volume = parseFloat(volumeSlider.value);
});

muteBtn.addEventListener('click', function(){
  muted = !muted;
  muteBtn.setAttribute('aria-pressed', String(muted));
  muteBtn.textContent = muted ? '🔇 Muted' : '🔈 Mute';
});

window.addEventListener('keydown', function(e){
  var active = document.activeElement;
  if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;

  var key = e.key;
  if (key >= '1' && key <= '4') {
    var index = parseInt(key, 10) - 1;
    if (index >= 0 && index < buttons.length) {
      buttons[index].click();
      buttons[index].focus();
    }
  }
});
