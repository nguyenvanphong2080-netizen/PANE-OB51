document.addEventListener('DOMContentLoaded', () => {
  const loginScreen = document.getElementById('login-screen');
  const menuScreen = document.getElementById('menu-screen');
  const loginBtn = document.getElementById('login-btn');
  const keyInput = document.getElementById('key-input');
  const loading = document.getElementById('loading');
  const loginMsg = document.getElementById('login-msg');
  const statusMsg = document.getElementById('status-msg');
  const successMsg = document.getElementById('success-msg');
  const menuButtons = document.querySelectorAll('.menu-btn');
  const gestureSwitch = document.getElementById('gesture-switch');

  const correctKey = '123';

  // Chức năng đăng nhập
  loginBtn.addEventListener('click', () => {
    loginMsg.textContent = '';
    const enteredKey = keyInput.value.trim();

    if (enteredKey !== correctKey) {
      loginMsg.textContent = 'Key không đúng. Vui lòng thử lại.';
      keyInput.value = '';
      return;
    }

    // Hiện loading kiểm tra máy 2s
    loading.classList.remove('hidden');
    loginBtn.disabled = true;
    keyInput.disabled = true;

    setTimeout(() => {
      loading.classList.add('hidden');
      loginScreen.classList.remove('active');
      menuScreen.classList.add('active');
      loginBtn.disabled = false;
      keyInput.disabled = false;
      keyInput.value = '';
      showSuccessMessage('Thông báo: Chạy thành công!');
    }, 2000);
  });

  // Bật tắt chức năng menu
  menuButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const statusSpan = btn.querySelector('.status');
      const isOn = statusSpan.classList.contains('on');

      if (isOn) {
        // Tắt chức năng
        statusSpan.classList.remove('on');
        statusSpan.textContent = 'OFF';
        statusMsg.textContent = '';
      } else {
        // Bật chức năng
        statusSpan.classList.add('on');
        statusSpan.textContent = 'ON';
        statusMsg.textContent = `Chức năng ${btn.textContent.trim()} đang chạy...`;
      }
    });
  });

  // Bật công tắc vuốt
  gestureSwitch.addEventListener('change', () => {
    if (gestureSwitch.checked) {
      alert('Cử chỉ vuốt BẬT');
    } else {
      alert('Cử chỉ vuốt TẮT');
    }
  });

  function showSuccessMessage(msg) {
    successMsg.textContent = msg;
    successMsg.classList.remove('hidden');
    setTimeout(() => {
      successMsg.classList.add('hidden');
    }, 4000);
  }
});