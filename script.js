document.getElementById('estimateForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var form = e.target;
    var name = form.name.value.trim(), phone = form.phone.value.trim(), zip = form.zip.value.trim();
    var box = document.getElementById('formSuccess'), title = document.getElementById('successTitle'),
        text = document.getElementById('successText'), actions = document.getElementById('successActions');
    box.classList.add('show'); actions.innerHTML = '';
    if (!name || !phone || !zip) {
      var missing = [];
      if (!name) missing.push('your name');
      if (!phone) missing.push('your phone');
      if (!zip) missing.push('your ZIP code');
      title.textContent = 'Almost there —';
      text.textContent = 'Please add ' + missing.join(', ') + ' so we can reach you.';
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      (!name ? form.name : (!phone ? form.phone : form.zip)).focus({ preventScroll: true });
      return;
    }
    var floor = form.floor.value, size = form.size.value, notes = form.notes.value.trim();
    var msg = 'Hi Floors & More! I\u2019d like a free in-home estimate.\nName: ' + name + '\nPhone: ' + phone +
      '\nZIP: ' + zip + '\nFloor: ' + floor + '\nApprox. size: ' + size + (notes ? '\nNotes: ' + notes : '');
    title.textContent = '✓ Thanks, ' + name.split(' ')[0] + ' — one last tap';
    text.textContent = 'Your request for ' + floor + ' in ZIP ' + zip + ' is ready to send. Tap below to text it to us at (678) 768-4437, and we\u2019ll reply to schedule your free in-home estimate.';
    var sms = document.createElement('a');
    sms.className = 'btn btn-gold';
    sms.href = 'sms:+16787684437?&body=' + encodeURIComponent(msg);
    sms.textContent = 'Text My Request';
    var call = document.createElement('a');
    call.className = 'btn btn-ghost';
    call.href = 'tel:+16787684437';
    call.textContent = 'Or Call (678) 768-4437';
    actions.appendChild(sms); actions.appendChild(call);
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });