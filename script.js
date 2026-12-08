//your JS code here. If required.
const codes = Array.from(document.querySelectorAll('.code-container .code'));

    codes.forEach((input, idx) => {
      input.addEventListener('input', (event) => {
        // Keep only the most recent single digit entered
        const digitsOnly = event.target.value.replace(/\D/g, '');
        event.target.value = digitsOnly ? digitsOnly[digitsOnly.length - 1] : '';

        if (event.target.value && idx < codes.length - 1) {
          codes[idx + 1].focus();
        }
      });

      input.addEventListener('keydown', (event) => {
        if (event.key === 'Backspace') {
          if (event.target.value) {
            event.target.value = '';
          }
          if (idx > 0) {
            codes[idx - 1].focus();
            codes[idx - 1].value = '';
          }
        }
      });
    });

    if (codes.length > 0) {
      codes[0].focus();
    }