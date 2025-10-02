function check() {
  const form = document.forms[0];
  const c1 = form.elements[0].checked;
  const c2 = form.elements[1].checked;
  const c3 = form.elements[2].checked;

  const wrapper = document.querySelector('.wrapper');

  if (c1 && c2 && c3) {
    if (!wrapper.classList.contains('throb')) {
      wrapper.classList.add('throb');
    }
  } else {
    wrapper.classList.remove('throb');
  }
}
