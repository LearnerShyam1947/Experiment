function checkAuth() {
  const token = localStorage.getItem('adminToken');
  const currentPath = window.location.pathname;

  if (!token && !currentPath.includes('/admin/login')) {
    window.location.href = '/admin/login';
    return false;
  }

  if (token && currentPath.includes('/admin/login')) {
    window.location.href = '/admin/dashboard';
    return false;
  }

  return true;
}

function showToast(message, type = 'success') {
  const alertContainer = document.createElement('div');
  alertContainer.className = 'alert-container';
  alertContainer.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `;

  document.body.appendChild(alertContainer);

  setTimeout(() => {
    alertContainer.remove();
  }, 5000);
}

function getAuthHeaders() {
  const token = localStorage.getItem('adminToken');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
}

if (!window.location.pathname.includes('/admin/login')) {
  checkAuth();
}
